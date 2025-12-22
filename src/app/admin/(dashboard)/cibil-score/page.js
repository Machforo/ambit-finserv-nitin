"use client";
import apiUrls from "@/src/apis/urls";
import DeleteConfirmationModal from "@/src/components/deleteConfirmation";
import { Loading } from "@/src/components/shared/Loading";
import useDeleteQuery from "@/src/hooks/deleteQuery.hook";
import useGetQuery from "@/src/hooks/getQuery.hook";
import { Box, useDisclosure } from "@chakra-ui/react";
import moment from "moment";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Search,
  Filter,
  Eye,
  ChevronLeft,
  ChevronRight,
  Users,
  CreditCard,
  TrendingUp,
  AlertTriangle,
  Clock,
  Calendar,
  DollarSign,
  Percent,
  X,
  Filter as FilterIcon,
  Download,
} from "lucide-react";

const CibilScoreAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_users: 0,
    limit: 10,
    has_next_page: false,
    has_prev_page: false,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState(-1);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    scoreRange: "",
    riskIndicators: [],
    dateRange: "",
    creditAccounts: "",
    paymentDelay: "",
    gstRegistered: "",
    businessType: "",
    loanAmount: "",
  });
  const { getQuery } = useGetQuery();
  const { deleteQuery, loading: deleteLoading } = useDeleteQuery();
  const [toggle, setToggle] = useState(false);
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteId, setDeleteId] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState(false);
  const [activeTab, setActiveTab] = useState("high-risk");
  const [utmData, setUtmData] = useState({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });


  const getCorrectUtm = (utm = "") => {
    const value = utm.toLowerCase();

    if (value.includes("google")) {
      return "GOOGLE";
    } else if (value.includes("ban") || value.includes("meta") || value.includes("facebook")) {
      return "META";
    } else {
      return utm.toUpperCase();
    }
  };

  // Screen reload functionality when component mounts (only once)
  useEffect(() => {
    // Check if this is the first visit to prevent infinite reload loop
    const hasReloaded = sessionStorage.getItem('cibil-score-reloaded');
    if (!hasReloaded) {
      sessionStorage.setItem('cibil-score-reloaded', 'true');
      window.location.reload();
    }



    const params = new URLSearchParams(window.location.search);
    console.log(params.toString(), "params");

    const utmContent = params.get("utm_content") || "";
    const utmSource = getCorrectUtm(utmContent);

    console.log(utmSource, "utmSource");
    const utmMedium = params.get("utm_medium") || "";
    console.log(utmMedium, "utmMedium");
    const utmCampaign = params.get("utm_campaign") || "";
    console.log(utmCampaign, "utmCampaign");
    setUtmData({
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
    });
    console.log(utmData, "utmData");

  }, []);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();


  const fetchCibilUsers = async (
    page = 1,
    search = "",
    sort = "createdAt",
    order = -1,
    filterParams = {}
  ) => {
    setLoading(true);
    console.log("Fetching CIBIL users with params:", {
      page,
      search,
      sort,
      order,
      filterParams,
    });

    const params = new URLSearchParams({
      page: page.toString(),
      limit: "10",
      sortBy: sort,
      sortOrder: order.toString(),
    });

    if (search) {
      params.append("search", search);
    }

    // Add filter parameters with proper mapping
    Object.entries(filterParams).forEach(([key, value]) => {
      if (
        value &&
        value !== "" &&
        (Array.isArray(value) ? value.length > 0 : true)
      ) {
        if (Array.isArray(value)) {
          // Handle risk indicators array
          if (key === 'riskIndicators') {
            value.forEach((v) => {
              if (v === 'npa') params.append('npa_tagging', 'YES');
              if (v === 'sma') params.append('sma_tagging', 'YES');
              if (v === 'write_off') params.append('write_off_tagging_last_12_months', 'YES');
            });
          } else {
            value.forEach((v) => params.append(key, v));
          }
        } else {
          // Map filter keys to backend expected keys
          const filterMapping = {
            'scoreRange': 'cibil_score_range',
            'dateRange': 'date_range',
            'creditAccounts': 'credit_accounts_range',
            'paymentDelay': 'payment_delay_range',
            'gstRegistered': 'gst_registered',
            'businessType': 'business_type',
            'loanAmount': 'loan_amount_range'
          };

          const backendKey = filterMapping[key] || key;
          params.append(backendKey, value);
        }
      }
    });

    const fullUrl = `${apiUrls.CibilScore.getCibilScore}/get?${params.toString()}`;
    console.log("Full API URL:", fullUrl);
    console.log("Filter parameters being sent:", filterParams);

    await getQuery({
      url: fullUrl,
      onSuccess: (result) => {
        const usersData =
          result?.data?.users || result?.users || result?.data || [];
        const paginationData = result?.data?.pagination ||
          result?.pagination || {
          current_page: 1,
          total_pages: 1,
          total_users: usersData.length,
          limit: 10,
          has_next_page: false,
          has_prev_page: false,
        };

        console.log("Processed users data:", usersData);
        console.log("Processed pagination data:", paginationData);

        setData(Array.isArray(usersData) ? usersData : []);
        setPagination(paginationData);
        setLoading(false);
      },
      onFail: (err) => {
        console.error("CIBIL API Error:", err);
        setLoading(false);
      },
    });
  };

  // Initial load
  useEffect(() => {
    fetchCibilUsers(1, "", "createdAt", -1, {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-fetch when search, sort, or filters change
  useEffect(() => {
    // Only trigger if there are actual changes
    const hasActiveFilters = Object.values(filters).some((v) =>
      v && v !== "" && (Array.isArray(v) ? v.length > 0 : true)
    );

    if (searchTerm || sortBy !== "createdAt" || sortOrder !== -1 || hasActiveFilters) {
      console.log("Triggering fetch with filters:", filters);
      fetchCibilUsers(1, searchTerm, sortBy, sortOrder, filters);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, sortBy, sortOrder, filters, toggle]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCibilUsers(1, searchTerm, sortBy, sortOrder, filters);
  };

  const handlePageChange = (page) => {
    fetchCibilUsers(page, searchTerm, sortBy, sortOrder, filters);
  };

  const handleSort = (field) => {
    const newOrder = sortBy === field ? -sortOrder : -1;
    setSortBy(field);
    setSortOrder(newOrder);
  };

  const handleFilterChange = (key, value) => {
    console.log(`Filter change: ${key} = ${value}`);
    setFilters((prev) => {
      const newFilters = {
        ...prev,
        [key]: value,
      };
      console.log("New filters state:", newFilters);
      return newFilters;
    });
  };

  const handleRiskIndicatorChange = (indicator) => {
    console.log(`Risk indicator change: ${indicator}`);
    setFilters((prev) => {
      const newRiskIndicators = prev.riskIndicators.includes(indicator)
        ? prev.riskIndicators.filter((item) => item !== indicator)
        : [...prev.riskIndicators, indicator];

      const newFilters = {
        ...prev,
        riskIndicators: newRiskIndicators,
      };
      console.log("New risk indicators:", newRiskIndicators);
      console.log("New filters state:", newFilters);
      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({
      scoreRange: "",
      riskIndicators: [],
      dateRange: "",
      creditAccounts: "",
      paymentDelay: "",
      gstRegistered: "",
      businessType: "",
      loanAmount: "",
    });
  };

  const getScoreColor = (score) => {
    if (score >= 750) return "text-green-600 bg-green-100";
    if (score >= 650) return "text-yellow-600 bg-yellow-100";
    if (score >= 550) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  const getScoreLabel = (score) => {
    if (score >= 750) return "Excellent";
    if (score >= 650) return "Good";
    if (score >= 550) return "Fair";
    return "Poor";
  };

  const getScoreCategory = (score) => {
    if (score >= 750) return "Excellent";
    if (score >= 650) return "Good";
    if (score >= 550) return "Fair";
    return "Poor";
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const onClickDelete = (id) => {
    // deleteQuery({
    //   url: apiUrls?.eAuction?.deleteAuction(id),
    //   onSuccess: () => {
    //     setToggle(!toggle);
    //     toast.success("EAuction deleted successfully");
    //   },
    //   onError: (error) => {
    //     console.log(error);
    //   },
    // });
  };

  const getActiveFiltersCount = () => {
    const activeFilters = Object.values(filters).filter(
      (value) =>
        value &&
        value !== "" &&
        (Array.isArray(value) ? value.length > 0 : true)
    );
    console.log("Active filters count:", activeFilters.length);
    console.log("Current filters state:", filters);
    return activeFilters.length;
  };

  // Function to fetch web token and download CIBIL report
  const downloadCibilReport = async (user) => {
    try {
      setDownloadingReport(true);
      console.log("Downloading CIBIL report for user:", user);

      // First, get the web token
      const response = await fetch(
        "https://dev.3.108.103.172.nip.io/api/v1/cibil-wrapper/getProductWebToken",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientKey: user.clientKey || "DEFAULT_CLIENT_KEY", // You may need to store this in user data
            PartnerCustomerId: user.PartnerCustomerId || user.id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Web token response:", data);

      const webToken = data?.data?.GetProductWebTokenResponse?.GetProductWebTokenSuccess?.WebToken;

      if (!webToken) {
        throw new Error("Web token not found in response");
      }

      // Generate the CIBIL report URL
      const reportUrl = `https://myscore.cibil.com/CreditView/webtokenasset.page?enterprise=AmbitFinvest&pcc=${user.clientKey || "DEFAULT_CLIENT_KEY"}&webtoken=${webToken}`;

      console.log("Generated report URL:", reportUrl);

      // Open the report in a new tab
      window.open(reportUrl, '_blank', 'noopener,noreferrer');

      console.log("CIBIL report opened successfully");
    } catch (error) {
      console.error("Error downloading CIBIL report:", error);
      alert("Error downloading CIBIL report. Please try again.");
    } finally {
      setDownloadingReport(false);
    }
  };

  // Helper function to create CSV content
  const createCSVContent = (userData) => {
    const headers = [
      "ID",
      "First Name",
      "Last Name",
      "Email",
      "Mobile Number",
      "Partner Customer ID",
      "Identifier ID",
      "Identifier Name",
      "Gender",
      "Date of Birth",
      "Created At",
      "CIBIL Score",
      "Population Rank",
      "Score Model",
      "Bounces Last 3 Months",
      "Bounces Last 6 Months",
      "Bounces Last 12 Months",
      "Inquiries Last 1 Month",
      "Inquiries Last 3 Months",
      "Inquiries Last 6 Months",
      "Maximum Delay EMI Payment",
      "Timely EMI Payment Percentage",
      "NPA Tagging",
      "SMA Tagging",
      "Write Off Tagging Last 12 Months",
      "High Credit All Loans",
      "Total Liabilities",
      "Total Secured Loans",
      "Total Unsecured Loans",
      "Credit Accounts Count",
      "Inquiries Count",
      "Bureau",
      "Report Date",
    ];

    return [
      headers.join(","),
      ...userData.map((user) =>
        [
          user.id || "",
          `"${user.first_name || ""}"`,
          `"${user.last_name || ""}"`,
          `"${user.email || ""}"`,
          `"${user.mobile_number || ""}"`,
          `"${user.PartnerCustomerId || ""}"`,
          `"${user.IdentifierId || ""}"`,
          `"${user.IdentifierName || ""}"`,
          `"${user.gender || ""}"`,
          `"${user.dob ? moment(user.dob).format("DD/MM/YYYY") : ""}"`,
          `"${user.created_at
            ? moment(user.created_at).format("DD/MM/YYYY HH:mm:ss")
            : ""
          }"`,
          user.cibil_score || 0,
          user.population_rank || 0,
          `"${user.score_model || ""}"`,
          user.bounces_last_3_months || 0,
          user.bounces_last_6_months || 0,
          user.bounces_last_12_months || 0,
          user.inquiries_last_1_month || 0,
          user.inquiries_last_3_months || 0,
          user.inquiries_last_6_months || 0,
          user.maximum_delay_emi_payment || 0,
          user.timely_emi_payment_percentage || 100,
          `"${user.npa_tagging || "NO"}"`,
          `"${user.sma_tagging || "NO"}"`,
          `"${user.write_off_tagging_last_12_months || "NO"}"`,
          user.high_credit_all_loans || 0,
          user.total_liabilities || 0,
          user.total_secured_loans || 0,
          user.total_unsecured_loans || 0,
          user.credit_accounts_count || 0,
          user.inquiries_count || 0,
          `"${user.bureau || "CIBIL"}"`,
          `"${user.report_date
            ? moment(user.report_date).format("DD/MM/YYYY HH:mm:ss")
            : ""
          }"`,
          user.utm_campaign || "",
          user.utm_source || "",
          user.utm_medium || "",
        ].join(",")
      ),
    ].join("\n");
  };

  // Helper function to download CSV file
  const downloadCSV = (csvContent, filename) => {
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download users with risk score > 0
  const downloadHighRiskUsers = () => {
    try {
      const highRiskUsers = data.filter(user => {
        const riskScore = user.cibil_score || 0;
        return riskScore > 0;
      });

      if (highRiskUsers.length === 0) {
        alert("No users found with risk score greater than 0.");
        return;
      }

      const csvContent = createCSVContent(highRiskUsers);
      const hasActiveFilters = getActiveFiltersCount() > 0;
      const hasSearch = searchTerm.trim() !== "";
      const filename = `cibil_high_risk_users_${moment().format(
        "YYYY-MM-DD_HH-mm-ss"
      )}${hasActiveFilters || hasSearch ? "_filtered" : ""}.csv`;

      downloadCSV(csvContent, filename);

      console.log(`Downloaded ${highRiskUsers.length} high risk users`);
      alert(`Downloaded ${highRiskUsers.length} high risk users (score > 0)`);
    } catch (error) {
      console.error("Error downloading high risk users:", error);
      alert("Error downloading high risk users file. Please try again.");
    }
  };

  // Download users with risk score <= 0 or no score
  const downloadLowRiskUsers = () => {
    try {
      const lowRiskUsers = data.filter(user => {
        const riskScore = user.cibil_score || 0;
        return riskScore <= 0;
      });

      if (lowRiskUsers.length === 0) {
        alert("No users found with risk score less than or equal to 0.");
        return;
      }

      const csvContent = createCSVContent(lowRiskUsers);
      const hasActiveFilters = getActiveFiltersCount() > 0;
      const hasSearch = searchTerm.trim() !== "";
      const filename = `cibil_low_risk_users_${moment().format(
        "YYYY-MM-DD_HH-mm-ss"
      )}${hasActiveFilters || hasSearch ? "_filtered" : ""}.csv`;

      downloadCSV(csvContent, filename);

      console.log(`Downloaded ${lowRiskUsers.length} low risk users`);
      alert(`Downloaded ${lowRiskUsers.length} low risk users (score <= 0)`);
    } catch (error) {
      console.error("Error downloading low risk users:", error);
      alert("Error downloading low risk users file. Please try again.");
    }
  };

  // Original download all functionality
  const downloadExcel = () => {
    try {
      const csvContent = createCSVContent(data);
      const hasActiveFilters = getActiveFiltersCount() > 0;
      const hasSearch = searchTerm.trim() !== "";
      const filename = `cibil_score_data_${moment().format(
        "YYYY-MM-DD_HH-mm-ss"
      )}${hasActiveFilters || hasSearch ? "_filtered" : ""}.csv`;

      downloadCSV(csvContent, filename);

      console.log("Excel download initiated successfully");
      console.log(
        `Downloaded ${data.length} records${hasActiveFilters || hasSearch ? " (filtered)" : ""
        }`
      );
    } catch (error) {
      console.error("Error downloading Excel file:", error);
      alert("Error downloading file. Please try again.");
    }
  };

  if (loading || deleteLoading) {
    return <Loading />;
  }

  return (
    <Box background="white" className="min-h-screen p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          CIBIL Score Management
        </h1>
        <p className="text-gray-600">
          Manage and monitor CIBIL score requests from users
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">
                {pagination.total_users}
              </p>
            </div>
          </div>
        </div>

        {/* <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <CreditCard className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Active Accounts
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {data.reduce(
                  (sum, user) => sum + (user.credit_accounts_count || 0),
                  0
                )}
              </p>
            </div>
          </div>
        </div> */}

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Score</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.length > 0
                  ? Math.round(
                    data.reduce(
                      (sum, user) => sum + (user.cibil_score || 0),
                      0
                    ) / data.length
                  )
                  : 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">NPA Cases</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.filter((user) => user.npa_tagging === "YES").length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">CIBIL Score Available</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.filter(user => (user.cibil_score || 0) > 0).length}
              </p>
              <p className="text-xs text-gray-500">Score &gt; 0</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">CIBIL Score Unavailable</p>
              <p className="text-2xl font-bold text-gray-900">
                {data.filter(user => (user.cibil_score || 0) <= 0).length}
              </p>
              <p className="text-xs text-gray-500">Score &le; 0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by name, email, or mobile..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </form>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={downloadExcel}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
              title="Download All Users"
            >
              <Download className="h-4 w-4" />
              Download All
            </button>

            <button
              onClick={downloadHighRiskUsers}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
              title="Download CIBIL Score Available Users (Score > 0)"
            >
              <Download className="h-4 w-4" />
              CIBIL Score Available
            </button>

            <button
              onClick={downloadLowRiskUsers}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
              title="Download CIBIL Score Unavailable Users (Score ≤ 0)"
            >
              <Download className="h-4 w-4" />
              CIBIL Score Unavailable
            </button>

            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="createdAt">Date Created</option>
              <option value="cibil_score">CIBIL Score</option>
              <option value="first_name">First Name</option>
              <option value="email">Email</option>
            </select>

            <button
              onClick={() => setSortOrder(-sortOrder)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {sortOrder === 1 ? "↑" : "↓"}
            </button>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${getActiveFiltersCount() > 0
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              <FilterIcon className="h-4 w-4" />
              Filters
              {getActiveFiltersCount() > 0 && (
                <span className="bg-white text-red-500 text-xs rounded-full px-2 py-1 font-medium">
                  {getActiveFiltersCount()}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="border-t border-gray-200 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* CIBIL Score Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CIBIL Score Range
                </label>
                <select
                  value={filters.scoreRange}
                  onChange={(e) =>
                    handleFilterChange("scoreRange", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All Scores</option>
                  <option value="excellent">Excellent (750+)</option>
                  <option value="good">Good (650-749)</option>
                  <option value="fair">Fair (550-649)</option>
                  <option value="poor">Poor (Below 550)</option>
                </select>
              </div>

              {/* Risk Indicators */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Risk Indicators
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.riskIndicators.includes("npa")}
                      onChange={() => handleRiskIndicatorChange("npa")}
                      className="mr-2 text-red-500 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-600">NPA Cases</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.riskIndicators.includes("sma")}
                      onChange={() => handleRiskIndicatorChange("sma")}
                      className="mr-2 text-yellow-500 focus:ring-yellow-500"
                    />
                    <span className="text-sm text-gray-600">SMA Cases</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.riskIndicators.includes("write_off")}
                      onChange={() => handleRiskIndicatorChange("write_off")}
                      className="mr-2 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-600">
                      Write-off Cases
                    </span>
                  </label>
                </div>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Range
                </label>
                <select
                  value={filters.dateRange}
                  onChange={(e) =>
                    handleFilterChange("dateRange", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
              </div>

              {/* Credit Accounts */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Credit Accounts
                </label>
                <select
                  value={filters.creditAccounts}
                  onChange={(e) =>
                    handleFilterChange("creditAccounts", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All</option>
                  <option value="0">No Accounts</option>
                  <option value="1-3">1-3 Accounts</option>
                  <option value="4-6">4-6 Accounts</option>
                  <option value="7+">7+ Accounts</option>
                </select>
              </div>

              {/* Payment Delay */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Delay
                </label>
                <select
                  value={filters.paymentDelay}
                  onChange={(e) =>
                    handleFilterChange("paymentDelay", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All</option>
                  <option value="0">No Delay</option>
                  <option value="1-30">1-30 Days</option>
                  <option value="31-60">31-60 Days</option>
                  <option value="60+">60+ Days</option>
                </select>
              </div>

              {/* GST Registration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GST Registered
                </label>
                <select
                  value={filters.gstRegistered}
                  onChange={(e) =>
                    handleFilterChange("gstRegistered", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>

              {/* Business Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Type
                </label>
                <select
                  value={filters.businessType}
                  onChange={(e) =>
                    handleFilterChange("businessType", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All</option>
                  <option value="proprietorship">Proprietorship</option>
                  <option value="partnership">Partnership</option>
                  <option value="private_limited">Private Limited</option>
                  <option value="public_limited">Public Limited</option>
                  <option value="llp">LLP</option>
                </select>
              </div>

              {/* Loan Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Amount
                </label>
                <select
                  value={filters.loanAmount}
                  onChange={(e) =>
                    handleFilterChange("loanAmount", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">All Amounts</option>
                  <option value="0-100000">₹0 - ₹1 Lakh</option>
                  <option value="100000-500000">₹1 Lakh - ₹5 Lakhs</option>
                  <option value="500000-1000000">₹5 Lakhs - ₹10 Lakhs</option>
                  <option value="1000000-5000000">₹10 Lakhs - ₹50 Lakhs</option>
                  <option value="5000000+">₹50 Lakhs+</option>
                </select>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                {getActiveFiltersCount()} active filter
                {getActiveFiltersCount() !== 1 ? "s" : ""}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Clear All
                </button>
                <button
                  onClick={() => {
                    console.log("Apply Filters clicked with:", filters);
                    fetchCibilUsers(1, searchTerm, sortBy, sortOrder, filters);
                  }}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tabbed Interface */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden mb-6">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("high-risk")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === "high-risk"
                ? "border-green-500 text-green-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Cibil Score Available
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                  {data.filter(user => (user.cibil_score || 0) > 0).length}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("low-risk")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === "low-risk"
                ? "border-red-500 text-red-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Cibil Score Unavailable
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">
                  {data.filter(user => (user.cibil_score || 0) <= 0).length}
                </span>
              </div>
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="overflow-x-auto">
          {/* High Risk Users Table */}
          {activeTab === "high-risk" && (
            <div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User Info
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CIBIL Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Credit Analysis
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Risk Indicators
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Financial Summary
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        utm_campaign
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        utm_source
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        utm_medium
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.filter(user => (user.cibil_score || 0) > 0).map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* User Info */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {user.first_name} {user.last_name}
                            </div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                            <div className="text-sm text-gray-500">
                              {user.mobile_number}
                            </div>
                            <div className="text-xs text-gray-500">
                              ID: {user.IdentifierId || "N/A"}
                            </div>
                            <div className="text-xs text-gray-500">
                              Name: {user.IdentifierName || "N/A"}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              {moment(user.created_at).format("DD MMM YYYY, h:mm A")}
                            </div>
                          </div>
                        </td>

                        {/* CIBIL Score */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-center">
                            <div
                              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(
                                user.cibil_score
                              )}`}
                            >
                              {user.cibil_score}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {getScoreLabel(user.cibil_score)}
                            </div>
                            <div className="text-xs text-gray-600 mt-1">
                              Top {user.population_rank}%
                            </div>
                          </div>
                        </td>

                        {/* Credit Analysis */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                Bounces (3M/6M/12M):
                              </span>
                              <span className="font-medium">
                                {user.bounces_last_3_months || 0}/
                                {user.bounces_last_6_months || 0}/
                                {user.bounces_last_12_months || 0}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                Inquiries (1M/3M/6M):
                              </span>
                              <span className="font-medium">
                                {user.inquiries_last_1_month || 0}/
                                {user.inquiries_last_3_months || 0}/
                                {user.inquiries_last_6_months || 0}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Max Delay:</span>
                              <span className="font-medium">
                                {user.maximum_delay_emi_payment || 0} days
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Timely Payment:</span>
                              <span className="font-medium">
                                {user.timely_emi_payment_percentage?.toFixed(2) ||
                                  100}
                                %
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Risk Indicators */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              {user.npa_tagging === "YES" && (
                                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
                                  NPA
                                </span>
                              )}
                              {user.sma_tagging === "YES" && (
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
                                  SMA
                                </span>
                              )}
                              {user.write_off_tagging_last_12_months === "YES" && (
                                <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full font-medium">
                                  Write-off
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-gray-600">
                              Credit Accounts: {user.credit_accounts_count || 0}
                            </div>
                            <div className="text-xs text-gray-600">
                              Total Inquiries: {user.inquiries_count || 0}
                            </div>
                          </div>
                        </td>

                        {/* Financial Summary */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">High Credit:</span>
                              <span className="font-medium">
                                {formatCurrency(user.high_credit_all_loans || 0)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">
                                Total Liabilities:
                              </span>
                              <span className="font-medium">
                                {formatCurrency(user.total_liabilities || 0)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Secured:</span>
                              <span className="font-medium">
                                {formatCurrency(user.total_secured_loans || 0)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Unsecured:</span>
                              <span className="font-medium">
                                {formatCurrency(user.total_unsecured_loans || 0)}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setShowUserDetails(true);
                              }}
                              className="text-blue-600 hover:text-blue-900 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => downloadCibilReport(user)}
                              disabled={downloadingReport}
                              className="text-green-600 hover:text-green-900 hover:bg-green-50 p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Download CIBIL Report"
                            >
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {moment(user.created_at).format("DD MMM YYYY")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {moment(user.created_at).format("h:mm A")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.utm_campaign || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.utm_source || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.utm_medium || "-"}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Empty State for Cibil Score Available */}
              {data.filter(user => (user.cibil_score || 0) > 0).length === 0 && !loading && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <TrendingUp className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No users with CIBIL score available
                  </h3>
                  <p className="text-gray-500">
                    No users with CIBIL score greater than 0.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Low Risk Users Table */}
          {activeTab === "low-risk" && (
            <div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User Info
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CIBIL Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Credit Analysis
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Risk Indicators
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Financial Summary
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        utm_campaign
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        utm_source

                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        utm_medium
                      </th>

                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.filter(user => (user.cibil_score || 0) <= 0).map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* User Info */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {user.first_name} {user.last_name}
                            </div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                            <div className="text-sm text-gray-500">
                              {user.mobile_number}
                            </div>
                          </div>
                        </td>

                        {/* CIBIL Score */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <div
                                className={`w-3 h-3 rounded-full ${getScoreColor(user.cibil_score || 0)
                                  }`}
                              ></div>
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">
                                {user.cibil_score || 0}
                              </div>

                              <div className="text-sm text-gray-500">
                                {getScoreCategory(user.cibil_score || 0)}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Credit Analysis */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {user.credit_accounts_count || 0} accounts
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.inquiries_count || 0} inquiries
                          </div>
                        </td>

                        {/* Risk Indicators */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col space-y-1">
                            {user.npa_tagging === "YES" && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                NPA
                              </span>
                            )}
                            {user.sma_tagging === "YES" && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                SMA
                              </span>
                            )}
                            {user.write_off_tagging_last_12_months === "YES" && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                Write Off
                              </span>
                            )}
                            {user.npa_tagging !== "YES" &&
                              user.sma_tagging !== "YES" &&
                              user.write_off_tagging_last_12_months !== "YES" && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  Clean
                                </span>
                              )}
                          </div>
                        </td>

                        {/* Financial Summary */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            ₹{(user.total_liabilities || 0).toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.timely_emi_payment_percentage || 100}% timely
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setShowUserDetails(true);
                              }}
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => {
                                setDeleteId(user.id);
                                onOpen();
                              }}
                              className="text-red-600 hover:text-red-900 transition-colors"
                              title="Delete User"
                            >
                              <X className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => downloadCibilReport(user)}
                              disabled={downloadingReport}
                              className="text-green-600 hover:text-green-900 transition-colors disabled:opacity-50"
                              title="Download CIBIL Report"
                            >
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {moment(user.created_at).format("DD MMM YYYY")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {moment(user.created_at).format("h:mm A")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.utm_campaign || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.utm_source || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {user.utm_medium || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Empty State for Cibil Score Unavailable */}
              {data.filter(user => (user.cibil_score || 0) <= 0).length === 0 && !loading && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <AlertTriangle className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No users with CIBIL score unavailable
                  </h3>
                  <p className="text-gray-500">
                    No users with CIBIL score less than or equal to 0.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {pagination.total_pages > 1 && (
        <div className="flex justify-center items-center gap-4 bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-6">
          <button
            onClick={() => handlePageChange(pagination.current_page - 1)}
            disabled={!pagination.has_prev_page}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {Array.from(
              { length: Math.min(5, pagination.total_pages) },
              (_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-2 rounded-lg transition-colors ${page === pagination.current_page
                      ? "bg-red-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                  >
                    {page}
                  </button>
                );
              }
            )}
          </div>

          <button
            onClick={() => handlePageChange(pagination.current_page + 1)}
            disabled={!pagination.has_next_page}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* User Details Modal */}
      {showUserDetails && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">
                  Detailed CIBIL Analysis
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => downloadCibilReport(selectedUser)}
                    disabled={downloadingReport}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Download CIBIL Report"
                  >
                    <Download className="h-4 w-4" />
                    {downloadingReport ? "Downloading..." : "Download Report"}
                  </button>
                  <button
                    onClick={() => setShowUserDetails(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">
                    Basic Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Full Name</p>
                      <p className="font-medium">
                        {selectedUser.first_name} {selectedUser.last_name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{selectedUser.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Mobile</p>
                      <p className="font-medium">
                        {selectedUser.mobile_number}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Gender</p>
                      <p className="font-medium">{selectedUser.gender}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date of Birth</p>
                      <p className="font-medium">
                        {moment(selectedUser.dob).format("DD MMM YYYY")}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Identifier ID</p>
                      <p className="font-medium">
                        {selectedUser.IdentifierId || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Identifier Name</p>
                      <p className="font-medium">
                        {selectedUser.IdentifierName || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">
                    CIBIL Score Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">CIBIL Score</p>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xl font-bold px-3 py-1 rounded-full ${getScoreColor(
                            selectedUser.cibil_score
                          )}`}
                        >
                          {selectedUser.cibil_score}
                        </span>
                        <span className="text-sm text-gray-600">
                          ({getScoreLabel(selectedUser.cibil_score)})
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Population Rank</p>
                      <p className="font-medium">
                        Top {selectedUser.population_rank}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Score Model</p>
                      <p className="font-medium">
                        {selectedUser.score_model || "CIBILTUSC3"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Credit Analysis Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Bounces Analysis */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Bounces Analysis
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Last 3 Months:
                      </span>
                      <span className="font-medium">
                        {selectedUser.bounces_last_3_months || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Last 6 Months:
                      </span>
                      <span className="font-medium">
                        {selectedUser.bounces_last_6_months || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Last 12 Months:
                      </span>
                      <span className="font-medium">
                        {selectedUser.bounces_last_12_months || 0}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Inquiries Analysis */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Inquiries Analysis
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Last 1 Month:
                      </span>
                      <span className="font-medium">
                        {selectedUser.inquiries_last_1_month || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Last 3 Months:
                      </span>
                      <span className="font-medium">
                        {selectedUser.inquiries_last_3_months || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Last 6 Months:
                      </span>
                      <span className="font-medium">
                        {selectedUser.inquiries_last_6_months || 0}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Risk Assessment */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Risk Assessment
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        NPA Tagging:
                      </span>
                      <span
                        className={`font-medium ${selectedUser.npa_tagging === "YES"
                          ? "text-red-600"
                          : "text-green-600"
                          }`}
                      >
                        {selectedUser.npa_tagging || "NO"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        SMA Tagging:
                      </span>
                      <span
                        className={`font-medium ${selectedUser.sma_tagging === "YES"
                          ? "text-yellow-600"
                          : "text-green-600"
                          }`}
                      >
                        {selectedUser.sma_tagging || "NO"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Write-off (12M):
                      </span>
                      <span
                        className={`font-medium ${selectedUser.write_off_tagging_last_12_months ===
                          "YES"
                          ? "text-orange-600"
                          : "text-green-600"
                          }`}
                      >
                        {selectedUser.write_off_tagging_last_12_months || "NO"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Credit Amounts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Credit Amounts
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        High Credit (All Loans):
                      </span>
                      <span className="font-medium">
                        {formatCurrency(
                          selectedUser.high_credit_all_loans || 0
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Total Liabilities:
                      </span>
                      <span className="font-medium">
                        {formatCurrency(selectedUser.total_liabilities || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Secured Loans:
                      </span>
                      <span className="font-medium">
                        {formatCurrency(selectedUser.total_secured_loans || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Unsecured Loans:
                      </span>
                      <span className="font-medium">
                        {formatCurrency(
                          selectedUser.total_unsecured_loans || 0
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Percent className="h-4 w-4" />
                    Payment Analysis
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Max Delay (Days):
                      </span>
                      <span className="font-medium">
                        {selectedUser.maximum_delay_emi_payment || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Timely Payment %:
                      </span>
                      <span className="font-medium">
                        {selectedUser.timely_emi_payment_percentage?.toFixed(
                          2
                        ) || 100}
                        %
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Credit Accounts:
                      </span>
                      <span className="font-medium">
                        {selectedUser.credit_accounts_count || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Total Inquiries:
                      </span>
                      <span className="font-medium">
                        {selectedUser.inquiries_count || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onClickDelete}
        id={deleteId}
      />
    </Box>
  );
};

export default CibilScoreAdmin;
