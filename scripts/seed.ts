/**
 * Seeds demo courses and FAQs.
 *
 *   npm run seed        Upserts courses and FAQs, and removes courses and FAQs
 *                       that are no longer in the seed data. Safe to run repeatedly.
 *   npm run seed:reset  First deletes every document in courses, faculty, toppers,
 *                       testimonials and faqs, then seeds. Enquiries are never touched.
 *
 * Faculty, toppers and testimonials are not seeded: the site hides those sections
 * until real records are added (later, from the ERP).
 */
import { config } from "dotenv";
import mongoose, { type AnyBulkWriteOperation } from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { CourseModel } from "@/models/Course";
import { EnquiryModel } from "@/models/Enquiry";
import { FacultyModel } from "@/models/Faculty";
import { FaqModel } from "@/models/Faq";
import { TestimonialModel } from "@/models/Testimonial";
import { TopperModel } from "@/models/Topper";
import { courses, faqs } from "./seed-data";

config({ path: [".env.local", ".env"], quiet: true });

const reset = process.argv.includes("--reset");

/** The slice of a Mongoose model this script needs (keeps the generics simple). */
type Collection = {
  bulkWrite(ops: AnyBulkWriteOperation[], options?: object): Promise<{ upsertedCount: number; modifiedCount: number }>;
  deleteMany(filter: object): PromiseLike<{ deletedCount: number }>;
  countDocuments(): PromiseLike<number>;
};

async function sync<T extends object, K extends keyof T & string>(label: string, model: Collection, items: T[], key: K) {
  const ops: AnyBulkWriteOperation[] = items.map((item) => ({
    updateOne: { filter: { [key]: item[key] }, update: { $set: item }, upsert: true },
  }));
  const written = await model.bulkWrite(ops, { ordered: true });
  const stale = await model.deleteMany({ [key]: { $nin: items.map((i) => i[key]) } });
  const total = await model.countDocuments();
  console.log(
    `${label.padEnd(8)} ${written.upsertedCount} inserted, ${written.modifiedCount} updated, ${stale.deletedCount} removed | ${total} in collection`,
  );
}

async function main() {
  await connectToDatabase();
  const enquiriesBefore = await EnquiryModel.countDocuments();

  if (reset) {
    const wiped: [string, Collection][] = [
      ["courses", CourseModel],
      ["faculty", FacultyModel],
      ["toppers", TopperModel],
      ["testimonials", TestimonialModel],
      ["faqs", FaqModel],
    ];
    for (const [label, model] of wiped) {
      const { deletedCount } = await model.deleteMany({});
      console.log(`Reset: deleted ${deletedCount} from ${label}`);
    }
  }

  await Promise.all([CourseModel.syncIndexes(), FaqModel.syncIndexes()]);
  await sync("Courses", CourseModel, courses, "slug");
  await sync("FAQs", FaqModel, faqs, "question");

  const counts = await Promise.all([
    FacultyModel.countDocuments(),
    TopperModel.countDocuments(),
    TestimonialModel.countDocuments(),
    EnquiryModel.countDocuments(),
  ]);
  console.log(`Faculty ${counts[0]}, toppers ${counts[1]}, testimonials ${counts[2]} (not seeded)`);
  console.log(`Enquiries ${counts[3]} (before: ${enquiriesBefore}, untouched)`);
  console.log("Seed complete.");
}

main()
  .catch((error: unknown) => {
    console.error("Seed failed:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
