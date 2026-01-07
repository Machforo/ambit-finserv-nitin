import { add } from "date-fns";

export const apiBaseUrl = "https://ambit-finserv-backend.vercel.app";
// export const apiBaseUrl = "https://dev.3.108.103.172.nip.io";
// export const apiBaseUrl = "http://localhost:8000";
// export const apiBaseUrl = "https://main.d1dq0tgcmdwyvd.amplifyapp.com";

const apiUrls = {
  auth: {
    authLogin: "/api/v1/user/login",
    updatePassword: "/api/v1/user/changePassword/",
  },
  eAuction: {
    getAuction: "/api/v1/eAuction",
    postAuction: "/api/v1/eAuction",
    deleteAuction: (id) => `/api/v1/eAuction/${id}`,
    updateAuction: (id) => `/api/v1/eAuction/${id}`,
  },
  upload: {
    uploadImage: "/api/v1/upload/uploadImage",
    uploadDocument: "/api/v1/upload/uploadDocument",
  },
  testimonial: {
    getTestimonials: "/api/v1/testimonial/get",
    addTestimonial: "/api/v1/testimonial/add",
    updateTestimonial: "/api/v1/testimonial/update",
    deleteTestimonial: "/api/v1/testimonial/delete",
  },
  leadership: {
    getLeadership: "/api/v1/leadership/get",
    addLeadership: "/api/v1/leadership/add",
    updateLeadership: "/api/v1/leadership/update",
    deleteLeadership: "/api/v1/leadership/delete",
  },
  ourJourney: {
    getOurJourney: "/api/v1/journey/get",
    addOurJourney: "/api/v1/journey/add",
    updateOurJourney: "/api/v1/journey/update",
    deleteOurJourney: "/api/v1/journey/delete",
  },
  policies: {
    getOurPolicies: "/api/v1/policies/get",
    addPolicies: "/api/v1/policies/add",
    updatePolicies: "/api/v1/policies/update",
    deletePolicies: "/api/v1/policies/delete",
  },
  ourValues: {
    getOurValues: "/api/v1/ourValues/",
    addOurValues: "/api/v1/ourValues/",
    updateOurValues: (id) => `/api/v1/ourValues/${id}`,
    deleteOurValues: (id) => `/api/v1/ourValues/${id}`,
  },
  disclosure: {
    getDisclosure: "/api/v1/disclosure/get",
    addDisclosure: "/api/v1/disclosure/add",
    updateDisclosure: "/api/v1/disclosure/update",
    deleteDisclosure: "/api/v1/disclosure/delete",
  },
  loanType: {
    getLoanType: "/api/v1/loanType/get",
  },
  awards: {
    getAllAwards: "/api/v1/awards",
    addAwards: "/api/v1/awards",
    updateAward: (id) => `/api/v1/awards/${id}`,
    deleteAward: (id) => `/api/v1/awards/${id}`,
  },
  blogs: {
    getAllBlogs: "/api/v1/blogs",
    addBlogs: "/api/v1/blogs",
    updateBlog: (id) => `/api/v1/blogs/${id}`,
    deleteBlog: (id) => `/api/v1/blogs/${id}`,
  },
  faq: {
    addFaq: "/api/v1/faq/",
    getFaq: "/api/v1/faq/",
    updateFaq: (id) => `/api/v1/faq/${id}`,
    deleteFaq: (id) => `/api/v1/faq/${id}`,
  },
  news: {
    addNews: "/api/v1/news/add",
    getNews: "/api/v1/news/get",
    updateNews: "/api/v1/news/update",
    deleteNews: "/api/v1/news/delete",
  },
  mediaContact: {
    addMediaContacts: "/api/v1/media-contacts/add",
    getMediaContacts: "/api/v1/media-contacts/get",
    updateMediaContacts: "/api/v1/media-contacts/update",
    deleteMediaContacts: "/api/v1/media-contacts/delete",
  },
  loans: {},
  address: {
    addAddress: "/api/v1/address/",
    getAddress: "/api/v1/address/",
    updateAddress: (id) => `/api/v1/address/${id}`,
    deleteAddress: (id) => `/api/v1/address/${id}`,
  },
  listingComplience: {
    addComplience: "/api/v1/compliances/add",
    getComplience: "/api/v1/compliances/get",
    updateComplience: "/api/v1/compliances/update",
    deleteComplience: "/api/v1/compliances/delete",
  },
  annualReports: {
    addAnnualReports: "/api/v1/annual-report/add",
    getAnnualReports: "/api/v1/annual-report/get",
    updateAnnualReports: "/api/v1/annual-report/update",
    deleteAnnualReports: "/api/v1/annual-report/delete",
  },
  partnerships: {
    addPartnerships: "/api/v1/partnerships/",
    getPartnerships: "/api/v1/partnerships/",
    updatePartnerships: (id) => `/api/v1/partnerships/${id}`,
    deletePartnerships: (id) => `/api/v1/partnerships/${id}`,
  },
  careers: {
    addCareer: "/api/v1/career/add",
    getCareer: "/api/v1/career/get",
    updateCareer: "/api/v1/career/update",
    deleteCareer: "/api/v1/career/delete",
    searchCareer: (search) => `/api/v1/career/search?search=${search}`,
    uploadCareer: "/api/v1/career/upload",
    getCareerDetails: "/api/v1/career/getCareerDetails",
    getJobResume: "/api/v1/resume/get",
    addJobResume: "/api/v1/resume/add",
    updateJobResume: "/api/v1/resume/update",
    deleteJobResume: "/api/v1/resume/delete",
  },
  funAtWork: {
    addFunAtWork: "/api/v1/funAtWork/add",
    getFunAtWork: "/api/v1/funAtWork/get",
    updateFunAtWork: "/api/v1/funAtWork/update",
    updateSingleFunAtWork: "/api/v1/funAtWork/updateSingle",
    deleteFunAtWork: "/api/v1/funAtWork/delete",
    deleteSingleImage: "/api/v1/funAtWork/deleteImage",
    getSingleFunAtWork: "/api/v1/funAtWork/getSingle",
    addSingleImage: "/api/v1/funAtWork/add",
  },
  perks: {
    addPerks: "/api/v1/perks/add",
    getPerks: "/api/v1/perks/get",
    updatePerks: "/api/v1/perks/update",
    deletePerks: "/api/v1/perks/delete",
  },
  branchAddress: {
    addBranchAddress: "/api/v1/branchAddress/add",
    getBranchAddress: "/api/v1/branchAddress/get",
    updateBranchAddress: "/api/v1/branchAddress/update",
    deleteBranchAddress: "/api/v1/branchAddress/delete",
    uploadBranchAddress: "/api/v1/branchAddress/upload",
    deleteMultiBranchAddress: "/api/v1/branchAddress/multidelete",
  },
  dashboard: {
    addDashboardAmmenities: "/api/v1/dashboard-ammenities/add",
    getDashboardAmmenities: "/api/v1/dashboard-ammenities/get",
    updateDashboardAmmenities: "/api/v1/dashboard-ammenities/update",
    deleteDashboardAmmenities: "/api/v1/dashboard-ammenities/delete",
  },
  loanApplications: {
    addLoanApplications: "/api/v1/loanApplications/add",
    checkLoanApplications: "/api/v1/loanApplications/check",
    getLoanApplications: "/api/v1/loanApplications/get",
    getLoanApplicationByID: "/api/v1/loanApplications/getId",
    updateLoanApplications: "/api/v1/loanApplications/update",
    deleteLoanApplications: "/api/v1/loanApplications/delete",
    getLeadIdByPhone: "/api/v1/loanApplications/getLeadIdByPhone",
  },
  affiliateMarketing: {
    addAffiliateMarketing: "/api/v1/affiliateMarketing/add",
    checkAffiliateMarketing: "/api/v1/affiliateMarketing/check",
    getAffiliateMarketing: "/api/v1/affiliateMarketing/get",
    updateAffiliateMarketing: "/api/v1/affiliateMarketing/update",
    deletAffiliateMarketing: "/api/v1/affiliateMarketing/delete",
  },
  subscriptions: {
    addSubscriptions: "/api/v1/subscriptions/add",
    getSubscriptions: "/api/v1/subscriptions/get",
    updateSubsciptions: "/api/v1/subscriptions/update",
    deleteSubscriptions: "/api/v1/subscriptions/delete",
  },
  loandetails: {
    addLoanDetails: "/api/v1/loandetails/add",
    getLoanDetails: "/api/v1/loandetails/get",
    updateLoanDetails: "/api/v1/loandetails/update",
    deleteLoanDetails: "/api/v1/loandetails/delete",
    uploadLoanDetails: "/api/v1/loandetails/upload",
    validate: "/api/v1/loandetails/validate-account-number",
  },
  nachMandate: {
    addNachMandate: "/api/v1/nachMandate/add",
    getNachMandate: "/api/v1/nachMandate/get",
    updateNachMandate: "/api/v1/nachMandate/update",
    deleteNachMandate: "/api/v1/nachMandate/delete",
  },
  qrCodes: {
    getQrCodes: "/api/v1/qrCodes/qrcodes",
    uploadQrCodes: "/api/v1/qrCodes/upload",
  },
  agreement: {
    addAgreement: "/api/v1/agreement/add",
    getAgreement: "/api/v1/agreement/get",
  },
  topupLoan: {
    addTopupLoan: "/api/v1/topupLoan/add",
    getTopupLoan: "/api/v1/topupLoan/get",
    checkMobileNumber: "/api/v1/topupLoan/check-mobile",
  },
  qrcForm: {
    addQRCForm: "/api/v1/qrForm/create",
    getQRCForm: "/api/v1/qrForm/get",
  },
  eligibilityCalculator: {
    addEligibilityCalculator: "/api/v1/eligibility-calculator/add",
    getEligibilityCalculator: "/api/v1/eligibility-calculator/get",
    updateEligibilityCalculator: "/api/v1/eligibility-calculator/update",
    checkEligibilityCalculator: "/api/v1/eligibility-calculator/check",
    getEligibilityCalculatorById: "/api/v1/eligibility-calculator/getById",
    deleteEligibilityCalculator: "/api/v1/eligibility-calculator/delete",
  },
  CibilScore: {
    addCibilScore: "/api/v1/cibil-score",
    getCibilScore: "/api/v1/cibil-score",
    checkExistingUser: "/api/v1/cibil-score/check-existing",
  },
  // New API endpoints from Postman collection
  loanApplicationsV2: {
    getAllLoanApplications: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.loan_type) queryParams.append("loan_type", params.loan_type);
      if (params.city) queryParams.append("city", params.city);
      if (params.state) queryParams.append("state", params.state);
      if (params.device_type)
        queryParams.append("device_type", params.device_type);
      if (params.start_date)
        queryParams.append("start_date", params.start_date);
      if (params.end_date) queryParams.append("end_date", params.end_date);
      if (params.search) queryParams.append("search", params.search);
      const queryString = queryParams.toString();
      return `/api/loan-applications${queryString ? `?${queryString}` : ""}`;
    },
    createLoanApplication: "/api/loan-applications",
    getLoanApplicationById: (id) => `/api/loan-applications/${id}`,
    updateLoanApplication: (id) => `/api/loan-applications/${id}`,
    deleteLoanApplication: (id) => `/api/loan-applications/${id}`,
  },
  policiesV2: {
    getAllPolicies: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.year) queryParams.append("year", params.year);
      const queryString = queryParams.toString();
      return `/api/policies${queryString ? `?${queryString}` : ""}`;
    },
    createPolicy: "/api/policies",
    getPolicyById: (id) => `/api/policies/${id}`,
    updatePolicy: (id) => `/api/policies/${id}`,
    deletePolicy: (id) => `/api/policies/${id}`,
  },
  disclosuresV2: {
    getAllDisclosures: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.year) queryParams.append("year", params.year);
      if (params.type) queryParams.append("type", params.type);
      const queryString = queryParams.toString();
      return `/api/disclosures${queryString ? `?${queryString}` : ""}`;
    },
    createDisclosure: "/api/disclosures",
    getDisclosureById: (id) => `/api/disclosures/${id}`,
    updateDisclosure: (id) => `/api/disclosures/${id}`,
    deleteDisclosure: (id) => `/api/disclosures/${id}`,
  },
  listingCompliancesV2: {
    getAllListingCompliances: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.year) queryParams.append("year", params.year);
      const queryString = queryParams.toString();
      return `/api/listing-compliances${queryString ? `?${queryString}` : ""}`;
    },
    createListingCompliance: "/api/listing-compliances",
    getListingComplianceById: (id) => `/api/listing-compliances/${id}`,
    updateListingCompliance: (id) => `/api/listing-compliances/${id}`,
    deleteListingCompliance: (id) => `/api/listing-compliances/${id}`,
  },
  // Additional API endpoints from Postman collection
  annualReportsV2: {
    getAllAnnualReports: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.year) queryParams.append("year", params.year);
      const queryString = queryParams.toString();
      return `/api/annual-reports${queryString ? `?${queryString}` : ""}`;
    },
    createAnnualReport: "/api/annual-reports",
    getAnnualReportById: (id) => `/api/annual-reports/${id}`,
    updateAnnualReport: (id) => `/api/annual-reports/${id}`,
    deleteAnnualReport: (id) => `/api/annual-reports/${id}`,
  },
  banners: {
    getAllBanners: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.screen_name)
        queryParams.append("screen_name", params.screen_name);
      if (params.device_type)
        queryParams.append("device_type", params.device_type);
      const queryString = queryParams.toString();
      return `/api/banners${queryString ? `?${queryString}` : ""}`;
    },
    createBanner: "/api/banners",
    getBannerById: (id) => `/api/banners/${id}`,
    updateBanner: (id) => `/api/banners/${id}`,
    deleteBanner: (id) => `/api/banners/${id}`,
  },
  addressesV2: {
    getAllAddresses: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      const queryString = queryParams.toString();
      return `/api/addresses${queryString ? `?${queryString}` : ""}`;
    },
    createAddress: "/api/addresses",
    getAddressById: (id) => `/api/addresses/${id}`,
    updateAddress: (id) => `/api/addresses/${id}`,
    deleteAddress: (id) => `/api/addresses/${id}`,
  },
  newsV2: {
    getAllNews: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.news_type) queryParams.append("news_type", params.news_type);
      const queryString = queryParams.toString();
      return `/api/news${queryString ? `?${queryString}` : ""}`;
    },
    createNews: "/api/news",
    getNewsById: (id) => `/api/news/${id}`,
    updateNews: (id) => `/api/news/${id}`,
    deleteNews: (id) => `/api/news/${id}`,
  },
};

export default apiUrls;
// export { apiBaseUrl };
