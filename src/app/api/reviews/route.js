import connectDB from "@/config/database";
import { Courses, Reviews } from "@/models/schemaModal";
import { serverError, success } from "@/utils/apiResponse";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 12, 1), 50);

    const reviews = await Reviews.find({ isApproved: true })
      .populate({ path: "courseId", select: "title slug categoryId", populate: { path: "categoryId", select: "name" } })
      .sort({ rating: -1, created_at: -1 })
      .limit(limit)
      .lean();

    const data = reviews.map((review) => ({
      _id: review._id,
      learnerName: review.learnerName || "VELHU Learner",
      roleTag: review.roleTag || "VELHU Student",
      rating: review.rating,
      comment: review.comment,
      courseTitle: review.courseId?.title || "VELHU Course",
      categoryName: review.categoryName || review.courseId?.categoryId?.name || "Course",
    }));

    return success("Reviews fetched successfully", data);
  } catch (error) {
    console.error("Reviews route error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch reviews" },
      { status: 500 },
    );
  }
}
