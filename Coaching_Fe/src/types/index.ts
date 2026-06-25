export interface BaseResponse {
  responseCode: number;
  responseMessage: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  shortDescription: string;
  subject: string;
  className: string;
  fee: number | null;
  feeType: string;
  duration: string;
  badgeText: string;
  displayOrder: number;
  mode: string;
  highlightPoints: string;
  imageUrl?: string;
  isPublished: boolean;
  isComboCourse: boolean;
  batches: Batch[];
}

export interface Batch {
  id: number;
  batchName: string;
  courseId: number;
  courseName: string;
  courseClassName?: string;
  startDate: string;
  endDate?: string;
  totalSeats: number;
  filledSeats: number;
  availableSeats: number;
  status: string;
  schedule?: string;
  liveClassLink?: string;
  instructorName?: string;
  enrollmentDeadline?: string;
}

export interface Testimonial {
  id: number;
  studentName: string;
  classYear: string;
  physicsScore?: string;
  mathScore?: string;
  totalScore?: string;
  chemistryScore?: string;
  biologyScore?: string;
  englishScore?: string;
  hindiScore?: string;
  scienceScore?: string;
  socialSciScore?: string;
  sanskritScore?: string;
  customScoresJson?: string;
  content: string;
  rating: number;
  displayOrder: number;
  isFeatured: boolean;
  imageUrl?: string;
}

export interface SiteSetting {
  id: number;
  settingKey: string;
  settingValue: string;
  description: string;
  group: string;
}

export interface Enrollment {
  id: number;
  batchId: number;
  batchName: string;
  courseName: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  address: string;
  previousClass: string;
  status: string;
  adminRemarks: string;
  validUpto: string | null;
  createdDate: string;
}

export interface ContactQuery {
  id: number;
  name: string;
  phone: string;
  message: string;
  transactionId: string | null;
  feeAmount: number | null;
  validUpto: string | null;
  createdDate: string;
}

export interface FeePayment {
  id: number;
  enrollmentId: number;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  transactionId: string;
  status: string;
}

export interface UserInfo {
  id: string;
  appUserId: number;
  email: string;
  userName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  userRoles: string[];
  isActive: boolean;
  token: string;
}
