/*
  Edit this file when you add courses, subjects or passwords.
  Passwords entered here are visible in the public website source. This is a basic
  front-end gate only, not secure paid access. Never use a password you rely on elsewhere.
*/
window.STUDENT_RESOURCE_DATA = {
  whatsappNumber: "+917869231186", // Country code +91 followed by the 10-digit WhatsApp number
  paymentNumber: "7869231186",
  individualQr: "assets/img/qr20.jpg",
  bundleQr: "assets/img/qr100.jpg", // Keep this exact name, or change it here to qr100.jpg / qr100.png if needed.
  departments: {
    arts: {
       commerce: {
      name: "Commerce",
      programs: [
        { id: "bcom", name: "B.Com", years: [1, 2, 3] },
        { id: "BFSI", name: "BFSI", years: [1, 2, 3] },
        { id: "mcom-accounting-finance", name: "M.Com. Accounting & Finance", years: [1, 2] },
        { id: "mcom-business-management", name: "M.Com. Business Management", years: [1, 2] },
        { id: "pgdca", name: "PGDCA", years: [1] }
      ],
      subjects: ["Financial Accounting", "Business Law", "Business Economics", "Business Communication", "Business Mathematics", "Rural Banking", "Cost Accounting", "Taxation (GST & Income Tax)", "Banking & Insurance", "Computer Applications",  "English", "Hindi", "Understanding India", "Tourism"]
    },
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
  // "commerce|bcom|1|important|financial-accounting": "your-password",
//  "commerce|bcom|1|pyq|financial-accounting": "your-password",
  individualPasswords: {
    
  
  "commerce|bcom|1|important|financial-accounting": "finance",
  "commerce|bcom|1|important|business-law": "business",
  "commerce|bcom|1|important|business-economics": "business",
  "commerce|bcom|1|important|business-communication": "business",
  "commerce|bcom|1|important|business-mathematics": "business",
  "commerce|bcom|1|important|rural-banking": "rural",
  "commerce|bcom|1|important|cost-accounting": "cost",
  "commerce|bcom|1|important|taxation-gst-income-tax": "tax",
  "commerce|bcom|1|important|banking-insurance": "banking",
  "commerce|bcom|1|important|computer-applications": "computer",
  "commerce|bcom|1|important|english": "english",
  "commerce|bcom|1|important|hindi": "hindi",
  "commerce|bcom|1|important|understanding-india": "india",
  "commerce|bcom|1|important|tourism": "tourism",

  "commerce|bcom|1|pyq|financial-accounting": "finance",
  },
  // Add one password per complete programme/year/category bundle.
  // "commerce|bcom-general|1|important": "your-bundle-password",
  // "commerce|bcom-general|1|pyq": "your-bundle-password",
  bundlePasswords: {

    "commerce|bcom|1|pyq": "pyq",
    "commerce|bcom|2|pyq": "pyq",
    "commerce|bcom|3|pyq": "pyq",
  
  
  }
};
