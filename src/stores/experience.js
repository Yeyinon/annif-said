import { reactive } from "vue";

import { EXPERIENCE_STATE } from "../constants/experienceState";

export const experience = reactive({

    state: EXPERIENCE_STATE.LOADING,

    loading:true,

    started:false,

    envelopeOpened:false,

    cakeBlown:false,

    galleryVisible:true,

    messageVisible:false,

    messageFinished:false,

    buttonVisible:false

});