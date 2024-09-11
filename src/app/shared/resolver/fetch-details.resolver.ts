import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ConversationService } from '../services/conversation.service';
import { map } from 'rxjs';
import { EncryptionService } from '../services/encryption-service';
import { conversationOptions } from '../constant/options.modal';
import { Fetch_Conversation_Response } from '../modal/newPayload.modal';

export const fetchDetailsResolver: ResolveFn<boolean> = (route, state) => {
  const conversationService = inject(ConversationService);
  const encryptionService = inject(EncryptionService);
  const patientData: any = {};
  const doctorData: any = {};
  let consultationData: any = [];
  let finalData: any = {};
  const payload = {
    patient_id: route.paramMap.get('id')!,
    session_type: encryptionService.getDecryptedData('session_type') === conversationOptions.Start_New_Conversation ? 1 : 2
  }
  conversationService.fetchConversation(payload).subscribe({
    next: (response: Fetch_Conversation_Response) => {
      consultationData = response?.data?.consultations;
      patientData.name = response?.data?.name;
      patientData.avtar = response?.data?.avtar;
      patientData.city = response?.data?.city;
      patientData.country = response?.data?.country;
      patientData.blood = response?.data?.blood;
      patientData.height = response?.data?.height;
      patientData.weight = response?.data?.weight;
      patientData.age = response?.data?.age;
      patientData.gender = response?.data?.gender;
      patientData.state = response?.data?.location;
      patientData.patient_id = response?.data?.patient_id;

      doctorData.name = response?.data?.doctor_name;
      doctorData.avtar = response?.data?.avtar;
      doctorData.patient_type = response?.data?.patient_type;
      doctorData.spaciality = response?.data?.specialization.map((data) => { return { name: data } });
      doctorData.symptoms = response?.data?.symptoms && response?.data?.symptoms.split(',').map((data) => { return { name: data } });
      const encryptedSessioModalId = encryptionService.encrypt(response?.data?.last_session_id);
      localStorage.setItem('last_session_modal_id', encryptedSessioModalId);
      const consultation_id = encryptionService.getDecryptedData('last_consultation_id');
      if (!consultation_id) {
        let last_consultation_id = encryptionService.encrypt(consultationData[0]?.id);
        localStorage.setItem('last_consultation_id', last_consultation_id);

      }
      const patient_model_id = encryptionService.encrypt(response?.data?.id);
      localStorage.setItem('patient_model_id', patient_model_id);
      if (patientData && doctorData && consultationData) {
        finalData['patientData'] = patientData;
        finalData['doctorData'] = doctorData;
        finalData['consultationData'] = response?.data?.consultations;
      }
    }
  });
  return finalData;
};
