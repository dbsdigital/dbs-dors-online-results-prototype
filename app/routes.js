//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require("govuk-prototype-kit");
const { get } = require("jquery");
const router = govukPrototypeKit.requests.setupRouter();
const commonCms = require("./cms/common.json");
const startText = require("./cms/start.json");
const stage2Text = require("./cms/progress_tracker/stage-2.json");
const stage5Option1Text = require("./cms/progress_tracker/stage-5-option-1.json");
const stage5Option2Text = require("./cms/progress_tracker/stage-5-option-2.json");
const applicantResultText = require("./cms/applicant-result.json");
const applicantResultNotClearText = require("./cms/applicant-result-not-clear.json");
const applicantResultWithdrawnText = require("./cms/applicant-result-withdrawn.json");
const applicantResultRemovedUpdateServiceText = require("./cms/applicant-result-removed-update-service.json");
const applicantShare1Text = require("./cms/applicant-share1.json");
const applicantShare2Text = require("./cms/applicant-share2.json");
const applicantShare3Text = require("./cms/applicant-share3.json");
const applicantManageShareText = require("./cms/applicant-manage-share.json");
const applicantContact = require("./cms/applicant-contact.json");
const employerViewCheckText = require("./cms/employer/employer-view-check.json");
const employerEnterCertText = require("./cms/employer/employer-enter-cert.json");
const employerResultText = require("./cms/employer/employer-result.json");
const employViewCompleteText = require("./cms/employer/employer-view-complete.json");
const createAccountText = require("./cms/one_login/create-account.json");
const signInText = require("./cms/one_login/sign-in.json");
const signInVerify = require("./cms/one_login/sign-in-verify.json");
const signInOtpText = require("./cms/one_login/sign-in-otp.json");

router.get("/{*path}", (req, res, next) => {
  res.locals.language = req.query?.lang || "en";
  next();
});

router.use("/disputes", require("./routes/disputes.routes"));

router.get("/progress_tracker/stage2", function (req, res) {
  const today = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = today.toLocaleDateString("en-GB", options);

  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  const optionsOneWeekAgo = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDateOneWeekAgo = oneWeekAgo.toLocaleDateString(
    "en-GB",
    optionsOneWeekAgo,
  );

  res.render("progress_tracker/stage2", {
    currentDate: formattedDate,
    formattedDateOneWeekAgo,
    cms: stage2Text[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/progress_tracker/stage5_option1", function (req, res) {
  const today = new Date();

  const sevenDaysAgo = new Date(today);
  const sixDaysAgo = new Date(today);
  const fiveDaysAgo = new Date(today);
  const twoDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  sixDaysAgo.setDate(today.getDate() - 6);
  fiveDaysAgo.setDate(today.getDate() - 5);
  twoDaysAgo.setDate(today.getDate() - 2);

  const formattedDateSevenDaysAgo = sevenDaysAgo.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedDateSixDaysAgo = sixDaysAgo.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedDateFiveDaysAgo = fiveDaysAgo.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedDateTwoDaysAgo = twoDaysAgo.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  res.render("progress_tracker/stage5_option1", {
    formattedDateSevenDaysAgo,
    formattedDateSixDaysAgo,
    formattedDateFiveDaysAgo,
    formattedDateTwoDaysAgo,
    cms: stage5Option1Text[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/progress_tracker/stage5_option2", function (req, res) {
  const today = new Date();
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = today.toLocaleDateString("en-GB", options);

  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);
  const optionsOneWeekAgo = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDateOneWeekAgo = oneWeekAgo.toLocaleDateString(
    "en-GB",
    optionsOneWeekAgo,
  );

  res.render("progress_tracker/stage5_option2", {
    currentDate: formattedDate,
    formattedDateOneWeekAgo,
    cms: stage5Option2Text[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/", (req, res) => {
  delete req.session.nc;
  res.render("/journeys");
});

router.get("/sign-out", (req, res) => {
  delete req.session.nc;
  res.redirect("/start");
});

router.get("/applicant", (req, res) => {
  delete req.session.nc;
  delete req.session.title;
  res.render("/index");
});

router.get("/applicant/title", (req, res) => {
  req.session.title = true;
  res.render("/index", { title: req.session.title });
});

router.get("/start", (req, res) => {
  delete req.session.nc;
  delete req.session.title;
  res.render("start", {
    title: req.session.title,
    cms: startText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/start/title", (req, res) => {
  delete req.session.nc;
  req.session.title = true;
  res.render("start", { title: req.session.title });
});

// start applicant journey with intention of showing not clear result after sign in
router.get("/start-nc", (req, res) => {
  req.session.nc = true;
  res.render("start", {
    title: req.session.title,
    cms: startText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

// applicant submitted email, entry point for the journey that ends in an unclear result
router.get("/applicant_submitted_email-nc", (req, res) => {
  res.render("applicant_submitted_email", {
    trackerLink: "/progress_tracker/stage5_option2?lang=en",
  });
});

router.get("/applicant-result", (req, res) => {
  if (req.session?.nc === true) {
    res.render("applicant-result-not-clear", {
      cms: applicantResultNotClearText[res.locals.language],
      commonCms: commonCms[res.locals.language],
    });
  } else {
    res.render("applicant-result", {
      cms: applicantResultText[res.locals.language],
      commonCms: commonCms[res.locals.language],
    });
  }
});

router.get("/applicant-result-same-table-line", (req, res) => {
  res.render("applicant-result-same-table-line", {
    cms: applicantResultText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-result-one-value-per-row", (req, res) => {
  res.render("applicant-result-one-value-per-row", {
    cms: applicantResultText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-result-summary-list", (req, res) => {
  res.render("applicant-result-summary-list", {
    cms: applicantResultText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-result-summary-list-cards", (req, res) => {
  res.render("applicant-result-summary-list-cards", {
    cms: applicantResultText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-share-1", (req, res) => {
  res.render("applicant-share-1", {
    cms: applicantShare1Text[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-share-2", (req, res) => {
  res.render("applicant-share-2", {
    cms: applicantShare2Text[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-share-3", (req, res) => {
  res.render("applicant-share-3", {
    cms: applicantShare3Text[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-manage-share", (req, res) => {
  res.render("applicant-manage-share", {
    cms: applicantManageShareText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-contact", (req, res) => {
  res.render("applicant-contact", {
    cms: applicantContact[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-result-nc", (req, res) => {
  res.render("applicant-result-not-clear", {
    cms: applicantResultNotClearText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-result-withdrawn", (req, res) => {
  res.render("applicant-result-withdrawn", {
    cms: applicantResultWithdrawnText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/applicant-result-removed-update-service", (req, res) => {
  res.render("applicant-result-removed-update-service", {
    cms: applicantResultRemovedUpdateServiceText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

// One Login
router.get("/create_account", (req, res) => {
  res.render("one_login/create_account", {
    cms: createAccountText[req.session?.data?.lang],
    commonCms: commonCms[req.session?.data?.lang],
  });
});

router.get("/sign_in", (req, res, _next) => {
  let backButton = "/create_account";
  res.render("one_login/sign_in", {
    cms: signInText[req.session?.data?.lang],
    commonCms: commonCms[req.session?.data?.lang],
    backButton: backButton,
    emailAddr: req.session?.selectedCertificate?.emailAddress || "",
    validation: null,
  });
});

//sign in password
router.get("/sign_in_verify", (req, res, _next) => {
  let backButton = "/sign_in";
  res.render("one_login/sign_in_verify", {
    cms: signInVerify[req.session?.data?.lang],
    commonCms: commonCms[req.session?.data?.lang],
    backButton: backButton,
    password: req.session?.selectedCertificate?.signInPassword || "",
    validation: null,
  });
});

router.get("/sign_in_otp", (req, res, _next) => {
  let backButton = "/sign_in_verify";
  res.render("one_login/sign_in_otp", {
    cms: signInOtpText[req.session?.data?.lang],
    commonCms: commonCms[req.session?.data?.lang],
    backButton: backButton,
    password: req.session?.selectedCertificate?.signInPassword || "",
    lang: req.session?.data?.lang,
    validation: null,
  });
});

router.get("/list-accounts", (req, res, _next) => {
  if (!req.session?.mockDBaccounts) {
    generateAccounts(req, false);
  }
  res.render("list-accounts", { accounts: req.session?.mockDBaccounts });
});

//enter cert num
router.get("/enter-certificate", (req, res, _next) => {
  res.render("/dashboard/enter-certificate");
});

router.post("/dashboard/enter-certificate", (req, res, _next) => {
  const dbsCertificateNumber = req.body["dbs-certificate-nr"];
  savePageData(req, req.body);
  const inputCache = loadPageData(req);
  const dataValidation = {};
  let selectedCertificate = undefined;

  if (!dbsCertificateNumber) {
    dataValidation["dbs-certificate-nr"] = "Enter certificate number";
  }
  if (
    dbsCertificateNumber.length !== 12 ||
    dbsCertificateNumber.slice(0, 2) !== "00" ||
    /^[0-9]+$/.test(dbsCertificateNumber) === false
  ) {
    dataValidation["dbs-certificate-nr"] = "Enter valid certificate number";
  }

  if (dbsCertificateNumber) {
    if (req.session?.mockDBaccounts) {
      selectedCertificate = req.session?.mockDBaccounts.find(
        (el) => dbsCertificateNumber === el.certificateNumber,
      );
      if (selectedCertificate) {
        req.session.selectedCertificate = selectedCertificate;
      } else {
        dataValidation["dbs-certificate-nr"] = "Enter valid certificate number";
      }
    }
  }

  if (Object.keys(dataValidation).length) {
    res.render("dashboard/enter-certificate", {
      cache: inputCache,
      validation: dataValidation,
    });
  } else {
    res.redirect("/create_account");
  }
});

//request OTP
router.get("/dashboard/request-otp", (req, res, _next) => {
  let backButton = "/dashboard/enter-certificate";
  res.render("dashboard/request-otp", {
    backButton: backButton,
    cache: null,
    mobileNumber: req.session?.selectedCertificate?.mobileNumber || "",
    validation: null,
  });
});

router.post("/dashboard/request-otp", (req, res, _next) => {
  res.redirect("/dashboard/enter-otp");
});

//enter OTP
router.get("/dashboard/enter-otp", (req, res, _next) => {
  let backButton = "/dashboard/request-otp";
  req.session.selectedCertificate.securityCode;
  res.render("dashboard/enter-otp", {
    backButton: backButton,
    mobileNumber: req.session?.selectedCertificate?.mobileNumber || "",
    validation: null,
  });
});

router.post("/dashboard/enter-otp", (req, res, _next) => {
  let securityCode = req.body["securityCode"];
  const dataValidation = {};

  if (!securityCode) {
    dataValidation["securityCode"] = "Enter security code";
  }

  if (securityCode != req.session.selectedCertificate.securityCode) {
    dataValidation["securityCode"] = "Incorrect security code";
  }

  if (Object.keys(dataValidation).length) {
    res.render("dashboard/enter-otp", {
      backButton: "/dashboard/request-otp",
      validation: dataValidation,
    });
  } else {
    res.redirect("/create_account");
  }
});

//sign in email

router.post("/sign_in", (req, res, _next) => {
  let postEmail = req.body["subEmail"];
  const dataValidation = {};

  if (!postEmail) {
    dataValidation["subEmail"] = "Enter email address";
  }

  if (postEmail != req.session.selectedCertificate.emailAddress) {
    dataValidation["subEmail"] = "Invalid email address";
  }

  if (Object.keys(dataValidation).length) {
    res.render("sign_in", {
      backButton: "/start",
      validation: dataValidation,
    });
  } else {
    res.redirect("/sign_in_verify");
  }
});

router.post("/sign_in_verify", (req, res, _next) => {
  let signInPass = req.body["userPass"];
  const dataValidation = {};

  if (!signInPass) {
    dataValidation["userPass"] = "Enter password";
  }

  if (signInPass != req.session.selectedCertificate.signInPassword) {
    dataValidation["userPass"] = "Incorrect password";
  }

  if (Object.keys(dataValidation).length) {
    res.render("sign_in_verify", {
      backButton: "/sign_in",
      validation: dataValidation,
    });
  } else {
    res.redirect("/results_certificate");
  }
});

//applicant certificate
router.get("/results_certificate", (req, res, _next) => {
  let backButton = "/start";
  let certificateIssueDate =
    req.session?.selectedCertificate?.certificateIssueDate;
  let certificateNumber = req.session?.selectedCertificate?.certificateNumber;
  let typeOfCheck = req.session?.selectedCertificate?.typeOfCheck;
  let typeOfWorkforce = req.session?.selectedCertificate?.typeOfWorkforce;
  let lastName = req.session?.selectedCertificate?.lastName;
  let firstName = req.session?.selectedCertificate?.firstName;
  let DOB = req.session?.selectedCertificate?.DOB;
  let firstLineAddress = req.session?.selectedCertificate?.firstLineAddress;
  let policeRecordsOfConvictions =
    req.session?.selectedCertificate?.policeRecordsOfConvictions;
  let bannerColour = "";
  let dateOfConviction = "";
  let offence = "";
  let date_offence = "";
  let court = "";
  let disposal = "";
  let police_force = "";
  let organisationName = req.session.selectedCertificate.organisationName;
  let shareCode = req.session.selectedCertificate.oneTimeShareCode;

  if (policeRecordsOfConvictions != "None recorded") {
    bannerColour = "blue";
    dateOfConviction += policeRecordsOfConvictions[0].date_conviction;
    offence += policeRecordsOfConvictions[1].offence;
    date_offence += policeRecordsOfConvictions[2].date_offence;
    court += policeRecordsOfConvictions[3].court;
    disposal += policeRecordsOfConvictions[4].disposal;
    police_force += policeRecordsOfConvictions[5].police_force;
  }

  let infoSection142Education =
    req.session?.selectedCertificate?.infoSection142Education;
  let dbsChildrenBarList = req.session?.selectedCertificate?.dbsChildrenBarList;
  let dbsAdultBarList = req.session?.selectedCertificate?.dbsAdultBarList;
  let otherInfoChiefPolice =
    req.session?.selectedCertificate?.otherInfoChiefPolice;
  let result = "revelant information";
  if (
    policeRecordsOfConvictions[0].date_conviction ==
      "None recorded - Not applicable" &&
    infoSection142Education == "None recorded" &&
    dbsChildrenBarList == "None recorded" &&
    dbsAdultBarList == "None recorded" &&
    otherInfoChiefPolice == "None recorded"
  ) {
    bannerColour = "green";
    result = "no relevant information";
  }

  res.render("results_certificate", {
    backButton: backButton,
    certificateIssueDate: certificateIssueDate,
    certificateNumber: certificateNumber,
    typeOfCheck: typeOfCheck,
    typeOfWorkforce: typeOfWorkforce,
    lastName: lastName,
    firstName: firstName,
    DOB: DOB,
    firstLineAddress: firstLineAddress,
    policeRecordsOfConvictions: policeRecordsOfConvictions,
    bannerColour: bannerColour,
    dateOfConviction: dateOfConviction,
    offence: offence,
    date_offence: date_offence,
    court: court,
    disposal: disposal,
    police_force: police_force,
    infoSection142Education: infoSection142Education,
    dbsChildrenBarList: dbsChildrenBarList,
    dbsAdultBarList: dbsAdultBarList,
    otherInfoChiefPolice: otherInfoChiefPolice,
    result: result,
    organisationName: organisationName,
    shareCode: shareCode,
    validation: null,
  });
});

//needs to be updated from /sign in to /share_OT_code_cert and functionality
router.post("/sign_in", (req, res, _next) => {
  let postEmail = req.body["subEmail"];
  const dataValidation = {};

  if (!postEmail) {
    dataValidation["subEmail"] = "Enter email address";
  }

  if (postEmail != req.session.selectedCertificate.emailAddress) {
    dataValidation["subEmail"] = "Invalid email address";
  }

  if (Object.keys(dataValidation).length) {
    res.render("sign_in", {
      backButton: "/start",
      validation: dataValidation,
    });
  } else {
    res.redirect("/sign_in_verify");
  }
});

//employer enter cert num
router.get("/employer/employer_enter_cert", (req, res) => {
  res.render("employer/employer_enter_cert", {
    cms: employerEnterCertText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/employer/employer_view_check", (req, res) => {
  res.render("employer/employer_view_check", {
    cms: employerViewCheckText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/employer/employer_view_cert", (req, res) => {
  res.render("employer/employer_view_cert", {
    cms: employerResultText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

router.get("/employer/employer_view_complete", (req, res) => {
  res.render("employer/employer_view_complete", {
    cms: employViewCompleteText[res.locals.language],
    commonCms: commonCms[res.locals.language],
  });
});

// Clear all data in session if you open /prototype-admin/clear-data
router.post("/prototype-admin/clear-data", function (req, res) {
  req.session.data = {};
  req.session.cache = {};
  generateAccounts(req, true);
  res.redirect("/start");
});

const generateAccounts = (req, refresh) => {
  if (!req.session?.mockDBaccounts) {
    const accounts = [];
    accounts.push({
      applicationNumber: "E2233445566",
      firstName: "Tariq",
      lastName: "Aziz",
      DOB: "14/05/1995",
      certificateIssueDate: "25/07/2022",
      certificateNumber: "001122334455",
      emailAddress: "tariq.doc@gmail.com",
      signInPassword: "superman3",
      mobileNumber: "07456782308",
      securityCode: "123456",
      resultsDayPerformed: "25/07/2022",
      typeOfCheck: "Enhanced with Barred",
      typeOfWorkforce: "Adult and Children",
      dateOfIssue: "25/07/2022",
      firstLineAddress: "1 Arcadia Avenue",
      policeRecordsOfConvictions: [
        { date_conviction: "None recorded - Not applicable" },
        { offence: "None recorded - Not applicable" },
        { date_offence: "None recorded - Not applicable" },
        { court: "None recorded - Not applicable" },
        { disposal: "None recorded - Not applicable" },
        { police_force: "None recorded - Not applicable" },
      ],
      infoSection142Education: "None recorded",
      dbsChildrenBarList: "None recorded",
      dbsAdultBarList: "None recorded",
      otherInfoChiefPolice: "None recorded",
      organisationName: "North Tees Hospital",
      oneTimeShareCode: "8wDsxn72",
    });
    accounts.push({
      applicationNumber: "E1177889910",
      firstName: "Jack",
      lastName: "Morton",
      DOB: "03/02/1978",
      certificateIssueDate: "04/08/2022",
      certificateNumber: "006677889910",
      emailAddress: "jack.beanstalk@hotmail.co.uk",
      signInPassword: "spiderman99!",
      mobileNumber: "07621432112",
      securityCode: "654321",
      resultsDayPerformed: "04/08/2022",
      typeOfCheck: "Enhanced",
      typeOfWorkforce: "Adult and Children",
      dateOfIssue: "04/08/2022",
      firstLineAddress: "23a Flatts Lane",
      policeRecordsOfConvictions: [
        { date_conviction: "12/08/2017" },
        { offence: "Obtaining property by deception" },
        { date_offence: "1/09/2006" },
        { court: "Coventry" },
        { disposal: "Probation order - 12 months" },
        { police_force: "Merseyside Police" },
      ],
      infoSection142Education: "None recorded",
      dbsChildrenBarList: "None recorded",
      dbsAdultBarList: "None recorded",
      otherInfoChiefPolice: "None recorded",
      organisationName: "JW Building Services",
      oneTimeShareCode: "2FvcPB24",
    });
    req.session.mockDBaccounts = accounts;
  } else if (req.session.mockDBaccounts && refresh) {
    delete req.session.mockDBaccounts;
    generateAccounts(req, false);
  }
};
