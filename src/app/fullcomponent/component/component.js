'use client';
import { useState } from "react";
export const useFullComponent = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [flash, setFlash] = useState(null);
    return { modalOpen, setModalOpen, flash, setFlash };
}