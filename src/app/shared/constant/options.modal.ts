export enum userOptions {
    Add_Patient = "Add patient personal details",
    Add_Symptoms = "Add symptoms",
    Add_Appointment = "Add appointment details",
    Set_Appointment = "Set an Appointment",
    Follow_UP = "Start Followup Consultation",
    Show_HIstory = "Show Consultation History",
    submit_Followup = 'submit followup',
    ADD_Patient_Details = 'Add Patient Details'

}


export enum optionValue {
    Add_Patient_value = `<form>
                    <p class="body m-0">Patient personal details :</p>
                    <p class="body m-0"><label for="patientName">Patient Name - <input type="text" class="hiddenFormControl" id="patientName" name="patientName"/></label></p>
                    <p class="body m-0"><label for="gender">Gender - <input type="text" class="hiddenFormControl" id="gender" name="gender"/></label></p>
                    <p class="body m-0"><label for="age">Age - <input type="text" class="hiddenFormControl" id="age" name="age"/></label></p>
                    <p class="body m-0"><label for="location">Location - <input type="text" class="hiddenFormControl" id="location" name="location"/></label></p>
                    <p class="body m-0"><label for="patientType">Patient Type - <input type="text" class="hiddenFormControl" id="patientType" name="patientType"/></label></p>
                </form>`,
    Add_Symtomps = '<form><p class="body m-0"><label for="symptoms">Add symptoms (separated by comma) - <input type="text" class="hiddenFormControl" id="symptoms" name="symptoms"/></label></p></form>',
    Add_Appointment = `<form>
                    <p class="body m-0">Patient appointment details :</p>
                    <p class="body m-0"><label for="patientType">Patient Type - <input type="text" class="hiddenFormControl" id="patientType" name="patientType"/></label></p>
                    <p class="body m-0"><label for="docterName">Doctor Name (Use &#64; to see the list of doctors) - <input type="text" class="hiddenFormControl" id="docterName" name="docterName"/></label></p>
                    <p class="body m-0"><label for="timeSlot">Time Slot - <input type="text" class="hiddenFormControl" id="timeSlot" name="timeSlot"/></label></p>
                </form>`
}


export enum conversationOptions{
    Start_New_Conversation = 'Start New Consultation',
    Follow_Up_Conversation = 'Follow up Conversation',
    Show_Consultation_History = 'Show Consultation History'

}


export  type ComponentType = 'Form' | 'ModalForm' | 'AddPatientModalForm';


// 