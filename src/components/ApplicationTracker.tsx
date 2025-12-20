    {/* Status Overview */}
    <div className="p-6 border-b border-gray-200 bg-gray-50">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <div
          onClick={() => setSelectedStatus("all")}
          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
            selectedStatus === "all"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {statusCounts.total}
            </div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
        </div>

        {Object.entries(statusConfig).map(([status, config]) => (
          <div
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              selectedStatus === status
                ? `${config.bg} ${config.bg.replace("bg-", "border-")}`
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {statusCounts[status] ?? 0}
              </div>
              <div className="text-sm text-gray-600">{config.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Applications List */}
    <div className="p-6">
      {filteredApplications.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {selectedStatus === "all"
              ? "No Applications Yet"
              : `No ${
                  statusConfig[selectedStatus as keyof typeof statusConfig]
                    ?.label
                } Applications`}
          </h3>
          <p className="text-gray-600">
            {selectedStatus === "all"
              ? "Start applying to jobs to track your applications here"
              : "No applications with this status found"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((application) => {
            const cfg = statusConfig[application.status];
            const StatusIcon = cfg.icon;

            return (
              <div
                key={application.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {application.jobTitle}
                      </h3>
                      <span
                        className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${cfg.bg} ${cfg.color}`}
                      >
                        <StatusIcon className="h-4 w-4 mr-1" />
                        {cfg.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-1" />
                        {application.company}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {application.location}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Applied:</span>{" "}
                        {formatDate(application.appliedDate)}
                      </div>
                      <div>
                        <span className="font-medium">Last Update:</span>{" "}
                        {formatDate(application.lastUpdate)}
                      </div>
                    </div>

                    {application.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">
                          {application.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button className="flex items-center px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View Job
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
</div>
