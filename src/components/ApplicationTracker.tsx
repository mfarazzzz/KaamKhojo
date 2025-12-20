"use client";
import React, { useState } from "react";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Calendar,
  Building,
  MapPin,
} from "lucide-react";

type Status =
  | "applied"
  | "under-review"
  | "shortlisted"
  | "interview-scheduled"
  | "rejected"
  | "hired";

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  location: string;
  appliedDate: Date;
  status: Status;
  lastUpdate: Date;
  notes?: string;
}

const statusConfig: Record<
  Status,
  { icon: any; color: string; bg: string; label: string }
> = {
  applied: {
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-100",
    label: "Applied",
  },
  "under-review": {
    icon: Clock,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
    label: "Under Review",
  },
  shortlisted: {
    icon: CheckCircle,
    color: "text-green-600",
    bg: "bg-green-100",
    label: "Shortlisted",
  },
  "interview-scheduled": {
    icon: Calendar,
    color: "text-purple-600",
    bg: "bg-purple-100",
    label: "Interview Scheduled",
  },
  rejected: {
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-100",
    label: "Rejected",
  },
  hired: {
    icon: CheckCircle,
    color: "text-green-600",
    bg: "bg-green-100",
    label: "Hired",
  },
};

const ApplicationTracker: React.FC = () => {
  const [applications] = useState<Application[]>([
    {
      id: "1",
      jobId: "1",
      jobTitle: "Senior Software Engineer",
      company: "TechCorp India",
      location: "Bangalore, Karnataka",
      appliedDate: new Date(),
      status: "under-review",
      lastUpdate: new Date(),
      notes: "Application submitted with portfolio",
    },
  ]);

  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredApplications =
    selectedStatus === "all"
      ? applications
      : applications.filter((app) => app.status === selectedStatus);

  const getStatusCounts = (): Record<string, number> => {
    const counts = applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] ?? 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      total: applications.length,
      ...counts,
    };
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <FileText className="h-6 w-6 text-blue-600" />
        Application Tracker
      </h2>

      {/* Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
        <div
          onClick={() => setSelectedStatus("all")}
          className={`p-4 border-2 rounded-lg cursor-pointer text-center ${
            selectedStatus === "all"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <p className="text-2xl font-bold">{statusCounts.total}</p>
          <p className="text-sm text-gray-500">Total</p>
        </div>

        {Object.entries(statusConfig).map(([status, config]) => (
          <div
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`p-4 border-2 rounded-lg cursor-pointer text-center ${
              selectedStatus === status
                ? `${config.bg} ${config.color}`
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <p className="text-2xl font-bold">
              {statusCounts[status] ?? 0}
            </p>
            <p className="text-sm text-gray-500">{config.label}</p>
          </div>
        ))}
      </div>

      {/* Results */}
      <div>
        {filteredApplications.length === 0 ? (
          <div className="text-center p-6 text-gray-500">
            No applications found.
          </div>
        ) : (
          filteredApplications.map((app) => (
            <div key={app.id} className="p-4 border rounded mb-3">
              <p className="font-semibold">{app.jobTitle}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ApplicationTracker;
