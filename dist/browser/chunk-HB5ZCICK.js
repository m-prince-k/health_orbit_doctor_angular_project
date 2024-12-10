import{a as h,p as e}from"./chunk-U42KQZTD.js";import{Z as r,da as o,g as a,hb as i}from"./chunk-3S6ZT2AK.js";var w=(()=>{class n{constructor(){this.patientRegTotalSteps=i(10),this.startstep=i(1),this.userResponse$=i(""),this.botResponse$=i(""),this.userChoice$=i(""),this.conversationMessage$=i([]),this.patientId$=i(""),this.conversationType=i(""),this.existingPatientDetails$=i({}),this.patientDetails$=i({}),this.doctorDetails$=i({}),this.showSummary$=i(!1),this.createSummary$=i(!1),this.selectedLangugae=i(""),this.selectConversation$=i(1),this.currentActiveTab$=new a("transcript"),this.isTranslate=i(!0),this.isSummaryCreated=i(!1),this.summaryCreatedData$=i(null),this.disableControl$=i(!1),this.startNewSession$=i("0"),this.httpClient=o(h),this.ADD_Patient_URL="add-patient-detail",this.Fetch_Patient="fetch-patient",this.Fetch_Conversation="fetch-conversation",this.Generate_Transcript="generate-transcript",this.OPTIMISE_TRANSCRIPT="optimize-transcript",this.Generate_Summary="generate-summary",this.patient_session="fetch-patient-session",this.generate_codes="generate-codes",this.all_consultations="consultations",this.all_consultations_detail="get-consultation",this.session_data="sessions",this.fetch_all_patient="fetch-all-patient",this.process_highlight="process-highlight",this.update_details="profile/update",this.update_password_Details="profile/update-password",this.language_setting="profile/other-setting",this.fetch_setting_details="profile",this.save_cookies="save-cookie",this.start_consultation="patient/separate-consultation",this.template_url="df/",this.refer_letter="referral-letter",this.fetchAdminSdetting="app-settings",this.postAdmin_appSetting="app-settings",this.save_edit_summary="edit-summary"}addPatient(t){return this.httpClient.post(`${e.url}${this.ADD_Patient_URL}`,t)}searchPatient(t){return this.httpClient.post(`${e.url}${this.Fetch_Patient}`,t)}fetchConversation(t){return this.httpClient.post(`${e.url}${this.Fetch_Conversation}`,t)}generateTranscript(t){return this.httpClient.post(`${e.url}${this.Generate_Transcript}`,t)}optimiseTranscript(t){return this.httpClient.post(`${e.url}${this.OPTIMISE_TRANSCRIPT}`,t)}createSummary(t){return this.httpClient.post(`${e.url}${this.Generate_Summary}`,t)}patientSession(t){return this.httpClient.post(`${e.url}${this.patient_session}`,t)}generateCodes(t){return this.httpClient.post(`${e.url}${this.generate_codes}`,t)}getAllConsultation(t){return this.httpClient.post(`${e.url}${this.all_consultations}`,t)}getAllConsultationDetail(t){return this.httpClient.get(`${e.url}${this.all_consultations_detail}/${t}`)}getSessionData(t){return this.httpClient.post(`${e.url}${this.session_data}`,t)}getAllPatient(t){return this.httpClient.post(`${e.url}${this.fetch_all_patient}`,t)}updateDetails(t){return this.httpClient.post(`${e.url}${this.update_details}`,t)}updatePasswordDetails(t){return this.httpClient.post(`${e.url}${this.update_password_Details}`,t)}updateLanguageSetting(t){return this.httpClient.post(`${e.url}${this.language_setting}`,t)}fetchSettingDetails(){return this.httpClient.get(`${e.url}${this.fetch_setting_details}`)}saveCookies(t){return this.httpClient.post(`${e.url}${this.save_cookies}`,t)}processHighlightCitation(t,s){let c=`Task: Match each section of the summary with its corresponding part in the optimized transcript.
                  Data:
                  - Transcript: ${JSON.stringify(t)}
                  - Summary: ${JSON.stringify(s)} 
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
                    }]`,l=`You are tasked with matching each section of a summary with its corresponding part in an optimized transcript. Follow these instructions carefully to complete the task:

                          1. You will be provided with two input variables:

                          - Transcript: ${JSON.stringify(t)}
                          - Summary: ${JSON.stringify(s)} 

                          2. Your objective is to find the exact matching text in the optimized transcript for each key point in the summary.

                          3. Follow these steps to match the summary points with the transcript:
                            a. Read through each key point in the summary.
                            b. Locate the corresponding text in the optimized transcript that matches the summary point.
                            c. Copy the exact text from the transcript, including both "Patient:" and "Doctor:" labels if present.
                            d. Do not modify or rephrase any text from either the summary or the transcript.
                            e. If a summary point refers to multiple sections of the transcript, include each corresponding section in an array.
                            f. Do not include any timestamps, only include the text.

                          4. Format your output as a JSON array of objects, where each object contains a 'summary' key with the summary text and an 'optimizeTranscript' key with an array of matched transcript sections. The structure should be as follows:

                          [
                            {
                              "summary": "<summary text>",
                              "optimizeTranscript": ["<matched transcript section 1>", "<matched transcript section 2>"]
                            },
                            {
                              "summary": "<summary text>",
                              "optimizeTranscript": ["<matched transcript section>"]
                            }
                          ]

                          5. Here's an example of the expected output format:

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
                            }
                          ]

                          6. Additional guidelines:
                            - Ensure that you retain all original wording from both "Patient:" and "Doctor:" labels.
                            - Keep the whole citation content when matching transcript sections.
                            - Be precise in your matching, ensuring that the transcript sections accurately reflect the content of the summary point.
                            - If you cannot find an exact match for a summary point, include the closest relevant section from the transcript.
                            - Double-check your output to ensure it follows the specified format and structure.

                          Remember : Output only the JSON object without any markdown, code formatting, or extra text. Do not use backticks or provide explanations.`,p={content:`You are an expert prompt engineer tasked with matching each section of a summary with its corresponding part in an optimized transcript. Follow these instructions carefully to complete the task:

             1. You will be provided with two input variables:

             - Transcript: ${JSON.stringify(t)}
             - Summary: ${JSON.stringify(s)} 

             2. Your objective is to find the exact matching text in the optimized transcript for each key point in the summary.

             3. Follow these steps to match the summary points with the transcript:
              a. Read through each key point in the summary.
              b. Locate the corresponding text in the optimized transcript that matches the summary point.
              c. Copy the exact text from the transcript, including both "Patient:" and "Doctor:" labels if present.
              d. Do not modify or rephrase any text from either the summary or the transcript.
              e. If a summary point refers to multiple sections of the transcript, include each corresponding section in an array.
              f. Do not include any timestamps, only include the text.

   
            Example:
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
              }
             ]

              Output Format: 

                          [
              {
               "summary": "",
               "optimizeTranscript": []
              },
              {
               "summary": "",
               "optimizeTranscript": []
              }
  ]

Additional Guidelines:
              - Ensure that you retain all original wording from both "Patient:" and "Doctor:" labels.
              - Keep the whole citation content when matching transcript sections.
              - Be precise in your matching, ensuring that the transcript sections accurately reflect the content of the              summary point.
              - If you cannot find an exact match for a summary point, include the closest relevant section from the transcript.
              - Double-check your output to ensure it follows the specified format and structure.

Remember : Output only the JSON object without any markdown, code formatting, or extra text. Do not use backticks or provide explanations.`};return this.httpClient.post(`${e.url}${this.process_highlight}`,p)}startConsultation(t){return this.httpClient.post(`${e.url}${this.start_consultation}`,t)}pdfTemplate(t,s){return this.httpClient.get(`${e.url}${this.template_url}${t}/${s}`)}saveEditSummary(t){return this.httpClient.post(`${e.url}${this.save_edit_summary}`,t)}refereLetter(t){return this.httpClient.post(`${e.url}${this.refer_letter}`,t)}appSettingUpdate(t){return this.httpClient.post(`${e.url}${this.postAdmin_appSetting}`,t)}appSettingFetch(){return this.httpClient.get(`${e.url}${this.fetchAdminSdetting}`)}static{this.\u0275fac=function(s){return new(s||n)}}static{this.\u0275prov=r({token:n,factory:n.\u0275fac,providedIn:"root"})}}return n})();export{w as a};
