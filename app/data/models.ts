export interface AuthData {
  accessToken: string;
  expiration: string;
}

export interface Person {
  id: string;
  firstName: string | any;
  lastName: string | any;
  mobilePhone: string | any;
  email: string;
  role: PersonRole;
  expoPushToken: string | any;
  personStatus: string;
  imageUrl: string;
  emailVerified: boolean;
  profileColor: string;
}

export interface Employee extends Person {
  services: Service[];
  active: string;
  bio: string;
  store: Store;
}

export interface Tenant {
  id: number;
  name: string;
  aboutUs: string;
  logoUrl: string;
  instagramProfileUrl: string;
}

export interface TenantType {
  id: string;
  labelSingular: string;
  labelPlural: string;
  employeeSingular: string;
  employeesPlural: string;
}

export interface Store {
  id: number;
  name: string;
  city: string;
  type: TenantType;
  tenant: Tenant;
  streetAddress: string;
  longitude: number | any;
  latitude: number | any;
}

export interface Service {
  id: number;
  name: string;
  cost: number;
  duration: number;
  category: Category;
  active: boolean;
  tenant: Tenant;
}

export interface Category {
  id: number;
  name: string;
  order: number;
  services: Service[];
}

export interface Appointment {
  id: string;
  services: Service[];
  employee: Employee;
  customer: Person;
  date: string | any;
  startTime: string;
  duration: string | any;
  endTime: string | any;
  price: number;
  customerName: string;
  status: AppointmentStatus | any;
}

export interface Notification {
  id: string;
  message: string;
  isRead: boolean;
  appointmentId: string;
  isDeleted: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  quantity: number;
  imageUrl: string;
  tenant: Tenant;
}

export interface Absence {
  id: string;
  absenceType: AbsenceType;
  storeId: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  reason: string;
}

export enum AbsenceType {
  COLLECTIVE = "COLLECTIVE",
  INDIVIDUAL = "INDIVIDUAL",
}

export enum AppointmentStatus {
  CREATED = "CREATED",
  APPROVED = "APPROVED",
  CANCELLED = "CANCELLED",
  DECLINED = "DECLINED",
  FINISHED = "FINISHED",
}

export enum PersonRole {
  CUSTOMER = "CUSTOMER",
  MANAGER = "MANAGER",
  EMPLOYEE = "EMPLOYEE",
  ADMIN = "ADMIN",
}

export default {};
