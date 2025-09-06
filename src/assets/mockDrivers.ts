import type { Driver } from '../config/tableConfig';

const mockDrivers: Driver[] = [
  {
    id: "1",
    name: "John Smith",
    location: "New York, NY",
    status: "Active",
    lastTripDate: "2025-01-15", // Recent
    email: "john.smith@example.com",
    phone: "+1-555-0123",
    licenseNumber: "DL123456789",
    vehicleType: "Truck",
    totalTrips: 45,
    rating: 4.8
  },
  {
    id: "2",
    name: "Sarah Johnson",
    location: "Los Angeles, CA",
    status: "Active",
    lastTripDate: "2025-01-10", // Recent
    email: "sarah.johnson@example.com",
    phone: "+1-555-0124",
    licenseNumber: "DL987654321",
    vehicleType: "Van",
    totalTrips: 32,
    rating: 4.9
  },
  {
    id: "3",
    name: "Mike Wilson",
    location: "Chicago, IL",
    status: "Inactive",
    lastTripDate: "2024-12-20", // Last month
    email: "mike.wilson@example.com",
    phone: "+1-555-0125",
    licenseNumber: "DL456789123",
    vehicleType: "Truck",
    totalTrips: 28,
    rating: 4.6
  },
  {
    id: "4",
    name: "Emily Davis",
    location: "Houston, TX",
    status: "Active",
    lastTripDate: "2024-11-15", // 2 months ago
    email: "emily.davis@example.com",
    phone: "+1-555-0126",
    licenseNumber: "DL789123456",
    vehicleType: "Van",
    totalTrips: 67,
    rating: 4.7
  },
  {
    id: "5",
    name: "David Brown",
    location: "Phoenix, AZ",
    status: "Active",
    lastTripDate: "2024-08-20", // 5 months ago
    email: "david.brown@example.com",
    phone: "+1-555-0127",
    licenseNumber: "DL321654987",
    vehicleType: "Truck",
    totalTrips: 89,
    rating: 4.9
  },
  {
    id: "6",
    name: "Lisa Anderson",
    location: "Philadelphia, PA",
    status: "Inactive",
    lastTripDate: "2024-06-10", // 7 months ago
    email: "lisa.anderson@example.com",
    phone: "+1-555-0128",
    licenseNumber: "DL654987321",
    vehicleType: "Van",
    totalTrips: 23,
    rating: 4.5
  },
  {
    id: "7",
    name: "Robert Taylor",
    location: "San Antonio, TX",
    status: "Active",
    lastTripDate: "2024-03-15", // 10 months ago
    email: "robert.taylor@example.com",
    phone: "+1-555-0129",
    licenseNumber: "DL147258369",
    vehicleType: "Truck",
    totalTrips: 156,
    rating: 4.8
  },
  {
    id: "8",
    name: "Jennifer Martinez",
    location: "San Diego, CA",
    status: "Active",
    lastTripDate: "2023-12-01", // 1 year ago
    email: "jennifer.martinez@example.com",
    phone: "+1-555-0130",
    licenseNumber: "DL369258147",
    vehicleType: "Van",
    totalTrips: 78,
    rating: 4.7
  },
  {
    id: "9",
    name: "William Garcia",
    location: "Dallas, TX",
    status: "Inactive",
    lastTripDate: "2023-08-30", // 1.5 years ago
    email: "william.garcia@example.com",
    phone: "+1-555-0131",
    licenseNumber: "DL852741963",
    vehicleType: "Truck",
    totalTrips: 34,
    rating: 4.4
  },
  {
    id: "10",
    name: "Amanda Rodriguez",
    location: "San Jose, CA",
    status: "Active",
    lastTripDate: "2022-06-15", // 2.5 years ago
    email: "amanda.rodriguez@example.com",
    phone: "+1-555-0132",
    licenseNumber: "DL963852741",
    vehicleType: "Van",
    totalTrips: 92,
    rating: 4.9
  },
  {
    id: "11",
    name: "Michael Chen",
    location: "Seattle, WA",
    status: "Active",
    lastTripDate: "2025-01-05", // Very recent
    email: "michael.chen@example.com",
    phone: "+1-555-0133",
    licenseNumber: "DL111222333",
    vehicleType: "Truck",
    totalTrips: 120,
    rating: 4.9
  },
  {
    id: "12",
    name: "Maria Rodriguez",
    location: "Miami, FL",
    status: "Inactive",
    lastTripDate: "2021-03-20", // 4 years ago
    email: "maria.rodriguez@example.com",
    phone: "+1-555-0134",
    licenseNumber: "DL444555666",
    vehicleType: "Van",
    totalTrips: 15,
    rating: 4.2
  }
];

export default mockDrivers;