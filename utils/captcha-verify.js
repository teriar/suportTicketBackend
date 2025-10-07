require('dotenv').config();
const {RecaptchaEnterpriseServiceClient} = require('@google-cloud/recaptcha-enterprise');

const client = new RecaptchaEnterpriseServiceClient({
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS
});

const projectID = "ticketdemo2025";
const projectPath = client.projectPath(projectID);

async function createAssessment(token) {
 
  const request = {
    parent: projectPath,
    assessment: {
      event: {
        token,
        siteKey: "6LenhNgrAAAAAL1A1qG-kbmd9qM74Yo95HCYkVmI",
        expectedAction: "LOGIN"
      }
    }
  };

  const [response] = await client.createAssessment(request);

  if (!response.tokenProperties.valid) {
    console.log(`Token inválido: ${response.tokenProperties.invalidReason}`);
    return null;
  }

 
  return response.riskAnalysis.score;
}

module.exports = { createAssessment };