/*
  Edit this file when you add courses, subjects or passwords.
  Passwords entered here are visible in the public website source. This is a basic
  front-end gate only, not secure paid access. Never use a password you rely on elsewhere.
*/
window.STUDENT_RESOURCE_DATA = {
  whatsappNumber: "919179311186", // Country code +91 followed by the 10-digit WhatsApp number
  paymentNumber: "7869231186",
  individualQr: "assets/img/qr20.jpg",
  bundleQr: "assets/img/qr100", // Keep this exact name, or change it here to qr100.jpg / qr100.png if needed.
  departments: {
    arts: {
      name: "Arts",
      programs: [
        { id: "ba", name: "B.A.", years: [1, 2, 3, 4] },
        { id: "ma-hindi", name: "M.A. Hindi", years: [1, 2] },
        { id: "ma-english", name: "M.A. English", years: [1, 2] },
        { id: "ma-political-science", name: "M.A. Political Science", years: [1, 2] },
        { id: "ma-economics", name: "M.A. Economics", years: [1, 2] },
        { id: "ma-history", name: "M.A. History", years: [1, 2] }
      ],
      subjects: ["Hindi Literature", "English Literature", "Political Science", "History", "Economics", "Sociology", "Sanskrit", "Geography"]
    },
    commerce: {
      name: "Commerce",
      programs: [
        { id: "bcom-general", name: "B.Com. (General)", years: [1, 2, 3] },
        { id: "bcom-computer-applications", name: "B.Com. (Computer Applications)", years: [1, 2, 3] },
        { id: "mcom-accounting-finance", name: "M.Com. Accounting & Finance", years: [1, 2] },
        { id: "mcom-business-management", name: "M.Com. Business Management", years: [1, 2] },
        { id: "pgdca", name: "PGDCA", years: [1] }
      ],
      subjects: ["Financial Accounting", "Business Law", "Business Economics", "Cost Accounting", "Taxation (GST & Income Tax)", "Banking & Insurance", "Computer Applications", "Business Communication"]
    },
    science: {
      name: "Science",
      programs: [
        { id: "bsc-biology", name: "B.Sc. (Biology group)", years: [1, 2, 3] },
        { id: "bsc-mathematics", name: "B.Sc. (Maths group)", years: [1, 2, 3] },
        { id: "msc-chemistry", name: "M.Sc. Chemistry", years: [1, 2] },
        { id: "msc-mathematics", name: "M.Sc. Mathematics", years: [1, 2] },
        { id: "msc-botany", name: "M.Sc. Botany", years: [1, 2] },
        { id: "msc-zoology", name: "M.Sc. Zoology", years: [1, 2] }
      ],
      subjects: ["Physics", "Chemistry", "Mathematics", "Botany", "Zoology", "Environmental Science", "Computer Science (basics)"]
    }
  },
  // Add each individual password using the key format shown below.
  // "commerce|bcom-general|1|important|financial-accounting": "your-password",
  // "commerce|bcom-general|1|pyq|financial-accounting": "your-password",
  individualPasswords: {},
  // Add one password per complete programme/year/category bundle.
  // "commerce|bcom-general|1|important": "your-bundle-password",
  // "commerce|bcom-general|1|pyq": "your-bundle-password",
  bundlePasswords: {}
};
