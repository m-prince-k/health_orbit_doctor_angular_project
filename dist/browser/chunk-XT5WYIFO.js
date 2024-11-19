import{a as h,p as e}from"./chunk-SDR7K3O7.js";import{Z as r,da as o,g as a,hb as i}from"./chunk-U2ZBYKX4.js";var f=(()=>{class s{constructor(){this.patientRegTotalSteps=i(10),this.startstep=i(1),this.userResponse$=i(""),this.botResponse$=i(""),this.userChoice$=i(""),this.conversationMessage$=i([]),this.patientId$=i(""),this.conversationType=i(""),this.existingPatientDetails$=i({}),this.patientDetails$=i({}),this.doctorDetails$=i({}),this.showSummary$=i(!1),this.createSummary$=i(!1),this.selectedLangugae=i(""),this.selectConversation$=i(1),this.currentActiveTab$=new a("transcript"),this.isTranslate=i(!0),this.isSummaryCreated=i(!1),this.summaryCreatedData$=i(null),this.disableControl$=i(!1),this.startNewSession$=i("0"),this.httpClient=o(h),this.ADD_Patient_URL="add-patient-detail",this.Fetch_Patient="fetch-patient",this.Fetch_Conversation="fetch-conversation",this.Generate_Transcript="generate-transcript",this.OPTIMISE_TRANSCRIPT="optimize-transcript",this.Generate_Summary="generate-summary",this.patient_session="fetch-patient-session",this.generate_codes="generate-codes",this.all_consultations="consultations",this.all_consultations_detail="get-consultation",this.session_data="sessions",this.fetch_all_patient="fetch-all-patient",this.process_highlight="process-highlight",this.update_details="profile/update",this.update_password_Details="profile/update-password",this.language_setting="profile/other-setting",this.fetch_setting_details="profile",this.save_cookies="save-cookie",this.start_consultation="patient/separate-consultation",this.template_url="df/",this.refer_letter="referral-letter"}addPatient(t){return this.httpClient.post(`${e.url}${this.ADD_Patient_URL}`,t)}searchPatient(t){return this.httpClient.post(`${e.url}${this.Fetch_Patient}`,t)}fetchConversation(t){return this.httpClient.post(`${e.url}${this.Fetch_Conversation}`,t)}generateTranscript(t){return this.httpClient.post(`${e.url}${this.Generate_Transcript}`,t)}optimiseTranscript(t){return this.httpClient.post(`${e.url}${this.OPTIMISE_TRANSCRIPT}`,t)}createSummary(t){return this.httpClient.post(`${e.url}${this.Generate_Summary}`,t)}patientSession(t){return this.httpClient.post(`${e.url}${this.patient_session}`,t)}generateCodes(t){return this.httpClient.post(`${e.url}${this.generate_codes}`,t)}getAllConsultation(t){return this.httpClient.post(`${e.url}${this.all_consultations}`,t)}getAllConsultationDetail(t){return this.httpClient.get(`${e.url}${this.all_consultations_detail}/${t}`)}getSessionData(t){return this.httpClient.post(`${e.url}${this.session_data}`,t)}getAllPatient(t){return this.httpClient.post(`${e.url}${this.fetch_all_patient}`,t)}updateDetails(t){return this.httpClient.post(`${e.url}${this.update_details}`,t)}updatePasswordDetails(t){return this.httpClient.post(`${e.url}${this.update_password_Details}`,t)}updateLanguageSetting(t){return this.httpClient.post(`${e.url}${this.language_setting}`,t)}fetchSettingDetails(){return this.httpClient.get(`${e.url}${this.fetch_setting_details}`)}saveCookies(t){return this.httpClient.post(`${e.url}${this.save_cookies}`,t)}processHighlightCitation(t,n){let l={content:`Task: Match each section of the summary with its corresponding part in the optimized transcript.
                  Data:
                  - Transcript: ${JSON.stringify(t)}
                  - Summary: ${JSON.stringify(n)} 
                  Instructions:
                  1. For each key point in the summary, locate the exact matching text in the optimized transcript.
                  2. Retain all original wording from both "Patient:" and "Doctor:" labels Do not modify or rephrase any text.
                  3. Keep the whole citation content.
                  4. If a summary point refers to multiple sections of the transcript, include each corresponding section in an array without altering the structure.
                  5. Do not include timestamps\u2014only include the text.
                  6. Ensure the output format is consistent and strictly adheres to the following structure.

                  Output format:
                  [
                    {
                      'summary': '<summary text>',
                      'optimizeTranscript': ['<matched transcript section 1>', '<matched transcript section 2>']
                    }, 
                    {
                      'summary': '<summary text>',
                      'optimizeTranscript': ['<matched transcript section>']
                    }
                  ]
                  
                  example output:
                  [
                    {
                      "summary": "Patient has been experiencing persistent headaches and occasional dizziness for the past couple of weeks, interfering with daily activities.",
                      "optimizeTranscript": [
                        "Diksha, a 27-year-old female patient, explained that she had been experiencing persistent",
                        "headaches and occasional dizziness for the past couple of weeks, which was starting to",
                        "interfere with her daily activities."
                      ]
                    },
                    {
                      "summary": "Headaches are described as throbbing pains around the temples and behind the eyes, often worse in the morning and sometimes lasting the entire day.",
                      "optimizeTranscript": [
                        "The patient described them",
                        "as throbbing pains around the temples and behind the eyes, often worse in the morning",
                        "and sometimes lasting the entire day."
                      ]
                    },
                    {
                      "summary": "Accompanying symptoms include nausea and sensitivity to bright light.",
                      "optimizeTranscript": [
                        "The patient also mentioned accompanying symptoms such as nausea and sensitivity to bright light."
                      ]
                    }]`};return this.httpClient.post(`${e.url}${this.process_highlight}`,l)}startConsultation(t){return this.httpClient.post(`${e.url}${this.start_consultation}`,t)}pdfTemplate(t,n){return this.httpClient.get(`${e.url}${this.template_url}${t}/${n}`)}refereLetter(t){return this.httpClient.post(`${e.url}${this.refer_letter}`,t)}static{this.\u0275fac=function(n){return new(n||s)}}static{this.\u0275prov=r({token:s,factory:s.\u0275fac,providedIn:"root"})}}return s})();export{f as a};
