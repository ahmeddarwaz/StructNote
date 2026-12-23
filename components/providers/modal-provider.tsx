"use client";

import { useSyncExternalStore } from "react";

import { SettingsModal } from "@/components/modals/settings-modal";
import { CoverImageModal } from "../modals/cover-image-modal";

const emptySubscribe = () => () => {};

export const ModalProvider = () => {
    const isMounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    if (!isMounted) {
        return null;
    }

    return (
        <>
            <SettingsModal />
            <CoverImageModal />
        </>
    );
};