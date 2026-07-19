import { computed } from "vue";

import birthday from "../data/birthday";

export function useExperience() {

    const canStart = computed(() => {

        return new Date() >= new Date(birthday.unlockDate);

    });

    return {

        canStart,

        waitingMessage: birthday.warningMessage,

    };

}