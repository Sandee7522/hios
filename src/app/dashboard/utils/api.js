/**
 * API base URL used by the frontend.
 *
 * In this repo you are using Next.js App Router route handlers under `src/app/api/**`.
 * That means the safest default is calling same-origin endpoints like `/api/auth/login`.
 *
 * If you later deploy a separate backend, set `NEXT_PUBLIC_API_URL` to something like:
 * - `https://your-backend.com/api`
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

// **********************************            *************************************
//                                   USERS API'S
// **********************************            *************************************

// user auth api's
export const REGISTER = `${API_URL}/auth/register`;
export const VERIFY_OTP = `${API_URL}/auth/verify-otp`;
export const RESEND_OTP = `${API_URL}/auth/resend-otp`;
export const LOGIN = `${API_URL}/auth/login`;
export const VERIFY_LOGIN_OTP = `${API_URL}/auth/verify-login-otp`;
export const RESEND_LOGIN_OTP = `${API_URL}/auth/resend-login-otp`;
export const LOGOUT = `${API_URL}/auth/logout`;
export const FORGET_PASSWORD = `${API_URL}/auth/forgetPassword`;
export const VERIFY_RESET_OTP = `${API_URL}/auth/verify-reset-otp`;
export const RESET_PASSWORD = `${API_URL}/auth/resetPassword`;
export const CREATE_PROFILE = `${API_URL}/auth/profile/createProfile`;
export const UPDATE_PROFILE = `${API_URL}/auth/profile/updateProfile`;
export const GET_PROFILE_BY_ID = (userId) => `${API_URL}/auth/profile/getProfileById/${userId}`;
export const GET_ALL_CATEGORY = `${API_URL}/category/getAllCategory`;
export const GET_ALL_COURSES = `${API_URL}/courses/getAllCourse`;
export const GET_STUDENT_REVIEWS = `${API_URL}/reviews`;
export const GET_COURSE_BY_SLUG = (slug) => `${API_URL}/courses/${slug}`;
export const GET_COURSE_DETAILS = (courseId) => `${API_URL}/courses/courseDetails?courseId=${courseId}`;
export const GET_ALL_MODULES_BYID = `${API_URL}/module&Lessons/getModuleById`;
export const MODULE_BY_COURSEID = `${API_URL}/module&Lessons/moduleByCourseId`;
export const GET_LESSON = `${API_URL}/module&Lessons/getLesson`;
export const MARK_LESSON_COMPLETED = `${API_URL}/module&Lessons/markCompleted`;

// Payment & Enrollment APIs
export const CREATE_ORDER = `${API_URL}/payment/createOrder`;
export const CREATE_PAYMENT = `${API_URL}/payment/createPayment`;
export const VERIFY_PAYMENT = `${API_URL}/payment/verifyPayment`;
export const FAILED_PAYMENT = `${API_URL}/payment/failedPayment`;
export const MAKE_ENROLL = `${API_URL}/enrollment/makeEnroll`;
export const SINGLE_ENROLLMENT = `${API_URL}/enrollment/singleEnrollment`;
export const USER_ENROLLMENTS = `${API_URL}/enrollment/userEnrollment`;

// **********************************            *************************************
//                                   ADMIN API'S
// **********************************            *************************************

// Coupon APIs
export const GENERATE_COUPON = `${API_URL}/coupon/generate`;
export const VALIDATE_COUPON = `${API_URL}/coupon/validate`;
export const APPLY_COUPON = `${API_URL}/coupon/apply`;

// Earning OTP APIs
export const SEND_EARNING_OTP = `${API_URL}/auth/earning-otp`;
export const VERIFY_EARNING_OTP = `${API_URL}/auth/verify-earning-otp`;

export const GET_ALL_USERS = `${API_URL}/auth/getAllUsers`;
export const FORCE_LOGOUT_USER = `${API_URL}/auth/forceLogout`;
export const GET_DELETION_LOGS = `${API_URL}/auth/deletion-logs`;
export const CREATE_ROLE = `${API_URL}/roleAssign/roles`;
export const GET_ALL_ROLES = `${API_URL}/roleAssign/roles`;
export const ASSIGN_ROLE = `${API_URL}/auth/assignRole`;
export const GET_ALL_ROLE = `${API_URL}/auth/getAllRoles`;
export const GET_ADMIN_DASHBOARD_STATS = `${API_URL}/admin/dashboard/stats`;

export const GET_ALL_CATEGORY_ADMIN = `${API_URL}/admin/category/getAllCategory`;
export const CREATE_CATEGORY_ADMIN = `${API_URL}/admin/category/createCategory`;
export const UPDATE_CATEGORY_ADMIN = `${API_URL}/admin/category/updateCategoryById`;
export const DELETE_CATEGORY_ADMIN = `${API_URL}/admin/category/deleteCategory`;
export const GET_CATEGORY_BY_ID_ADMIN = `${API_URL}/admin/category/getCategoryById`;

// not integrated thes API
export const GET_ALL_COURSES_ADMIN = `${API_URL}/admin/course/getAllCourse`;
export const GET_COURSE_BY_ID_ADMIN = `${API_URL}/admin/course/getCourseById`;
export const UPDATE_COURSE_ADMIN = `${API_URL}/admin/course/updateCourse`;
export const DELETE_COURSE_ADMIN = `${API_URL}/admin/course/deleteCourse`;
export const CREATE_MODULE_ADMIN = `${API_URL}/admin/modules/createModule`;
export const UPDATE_MODULE_ADMIN = `${API_URL}/admin/modules/updateModule`;
export const DELETE_MODULE_ADMIN = `${API_URL}/admin/modules/deleteModule`;
export const GET_MODULE_BY_ID_ADMIN = `${API_URL}/admin/modules/getModuleById`;
export const MODULE_BY_COURSEID_ADMIN = `${API_URL}/admin/modules/moduleByCourseId`;
export const GET_ALL_MODULE_ADMIN = `${API_URL}/admin/modules/getAllModule`;
export const RECODER_MODULE_ADMIN = `${API_URL}/admin/modules/recoderModule`;
export const REORDER_MODULE_ADMIN = `${API_URL}/admin/modules/reorderModule`;
export const CREATE_COURSE_ADMIN = `${API_URL}/admin/course/createCourse`;
export const COURSE_DETAILS_ADMIN = `${API_URL}/admin/course/courseDetails`;
export const GET_COURSE_DETAILS_ADMIN = (courseId) => `${API_URL}/admin/course/courseDetails?courseId=${courseId}`;
export const CREATE_LESSON_ADMIN = `${API_URL}/admin/lesson/createLesson`;
export const DELETE_LESSON_ADMIN = `${API_URL}/admin/lesson/deleteLesson`;
export const GET_LESSON_ADMIN = `${API_URL}/admin/lesson/getLesson`;
export const GET_ALL_LESSON_ADMIN = `${API_URL}/admin/lesson/getAllLesson`;
export const RE_ORDER_LESSON = `${API_URL}/admin/lesson/reOrderLesson`;
export const UPDATE_LESSON = `${API_URL}/admin/lesson/updateLesson`;

// **********************************            *************************************
//                                   INSTRUCTOR API'S
// **********************************            *************************************

// instructor course api's
// NOTE: These paths map to Next.js route handlers under `src/app/api/instructor/course/**`
export const GET_INSTRUCTOR_COURSES = `${API_URL}/instructor/course/getAllCourse`;
export const CREATE_COURSE = `${API_URL}/instructor/course/createCourse`;
export const UPDATE_COURSE = `${API_URL}/instructor/course/updateCourse`;
export const GET_INSTRUCTOR_COURSE_BY_ID = `${API_URL}/instructor/course/getCourseById`;

// instructor student api's
export const GET_COURSE_STUDENTS = `${API_URL}/instructor/students`;
export const GET_STUDENT_PROGRESS = `${API_URL}/instructor/students/progress`;

// instructor assignment api's
export const CREATE_ASSIGNMENT = `${API_URL}/instructor/assignments/create`;
export const GET_ASSIGNMENTS = `${API_URL}/instructor/assignments`;
export const GRADE_ASSIGNMENT = `${API_URL}/instructor/assignments/grade`;
