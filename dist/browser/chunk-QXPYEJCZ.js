import{a as h,p as i}from"./chunk-SDR7K3O7.js";import{Z as r,da as o,g as a,hb as e}from"./chunk-U2ZBYKX4.js";var f=(()=>{class s{constructor(){this.patientRegTotalSteps=e(10),this.startstep=e(1),this.userResponse$=e(""),this.botResponse$=e(""),this.userChoice$=e(""),this.conversationMessage$=e([]),this.patientId$=e(""),this.conversationType=e(""),this.existingPatientDetails$=e({}),this.patientDetails$=e({}),this.doctorDetails$=e({}),this.showSummary$=e(!1),this.createSummary$=e(!1),this.selectedLangugae=e(""),this.selectConversation$=e(1),this.currentActiveTab$=new a("transcript"),this.isTranslate=e(!0),this.isSummaryCreated=e(!1),this.summaryCreatedData$=e(null),this.disableControl$=e(!1),this.startNewSession$=e("0"),this.httpClient=o(h),this.ADD_Patient_URL="add-patient-detail",this.Fetch_Patient="fetch-patient",this.Fetch_Conversation="fetch-conversation",this.Generate_Transcript="generate-transcript",this.OPTIMISE_TRANSCRIPT="optimize-transcript",this.Generate_Summary="generate-summary",this.patient_session="fetch-patient-session",this.generate_codes="generate-codes",this.all_consultations="consultations",this.all_consultations_detail="get-consultation",this.session_data="sessions",this.fetch_all_patient="fetch-all-patient",this.process_highlight="process-highlight",this.update_details="profile/update",this.update_password_Details="profile/update-password",this.language_setting="profile/other-setting",this.fetch_setting_details="profile",this.save_cookies="save-cookie",this.start_consultation="patient/separate-consultation",this.template_url="df/"}addPatient(t){return this.httpClient.post(`${i.url}${this.ADD_Patient_URL}`,t)}searchPatient(t){return this.httpClient.post(`${i.url}${this.Fetch_Patient}`,t)}fetchConversation(t){return this.httpClient.post(`${i.url}${this.Fetch_Conversation}`,t)}generateTranscript(t){return this.httpClient.post(`${i.url}${this.Generate_Transcript}`,t)}optimiseTranscript(t){return this.httpClient.post(`${i.url}${this.OPTIMISE_TRANSCRIPT}`,t)}createSummary(t){return this.httpClient.post(`${i.url}${this.Generate_Summary}`,t)}patientSession(t){return this.httpClient.post(`${i.url}${this.patient_session}`,t)}generateCodes(t){return this.httpClient.post(`${i.url}${this.generate_codes}`,t)}getAllConsultation(t){return this.httpClient.post(`${i.url}${this.all_consultations}`,t)}getAllConsultationDetail(t){return this.httpClient.get(`${i.url}${this.all_consultations_detail}/${t}`)}getSessionData(t){return this.httpClient.post(`${i.url}${this.session_data}`,t)}getAllPatient(t){return this.httpClient.post(`${i.url}${this.fetch_all_patient}`,t)}updateDetails(t){return this.httpClient.post(`${i.url}${this.update_details}`,t)}updatePasswordDetails(t){return this.httpClient.post(`${i.url}${this.update_password_Details}`,t)}updateLanguageSetting(t){return this.httpClient.post(`${i.url}${this.language_setting}`,t)}fetchSettingDetails(){return this.httpClient.get(`${i.url}${this.fetch_setting_details}`)}saveCookies(t){return this.httpClient.post(`${i.url}${this.save_cookies}`,t)}processHighlightCitation(t,n){let l={content:`Task: Match each section of the summary with its corresponding part in the optimized transcript.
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
                    }]`};return this.httpClient.post(`${i.url}${this.process_highlight}`,l)}startConsultation(t){return this.httpClient.post(`${i.url}${this.start_consultation}`,t)}pdfTemplate(t,n){return this.httpClient.get(`${i.url}${this.template_url}${t}/${n}`)}static{this.\u0275fac=function(n){return new(n||s)}}static{this.\u0275prov=r({token:s,factory:s.\u0275fac,providedIn:"root"})}}return s})();export{f as a};
