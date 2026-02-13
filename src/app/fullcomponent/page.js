"use client";

import { useState } from "react";

import LoadingButton from "../../components/ui/buttons/LoadingButton";
import MetricCard from "../../components/ui/data/MetricCard";
import StatCard from "../../components/ui/data/StatCard";
import Tooltip from "../../components/ui/data/Tooltip";
import FileUpload from "../../components/ui/forms/FileUpload";
import Textarea from "../../components/ui/forms/Textarea";
import Skeleton from "../../components/ui/feedback/Skeleton";
import Spinner from "../../components/ui/feedback/Spinner";
import { Toast } from "../../components/ui/feedback/Toast";
import Card from "../../components/ui/layout/Card";
import Modal from "../../components/ui/layout/Modal";
import FlashMessage from "../../components/ui/flash/FlashMessage";


// Optional: still allow SSR
export const dynamic = "force-dynamic";

export default function FullComponentPage() {
    const [modalOpen, setModalOpen] = useState(false);
    const [flash, setFlash] = useState(null);

  const handleLoadClick = async () => {
    // fake async action for demo
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="container space-y-12">
        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <LoadingButton onClick={handleLoadClick}>
              Load Data
            </LoadingButton>
          </div>
        </section>

        {/* Data display */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Data Components</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard
              label="Total Users"
              value="1,234"
              icon={<span className="text-2xl">👤</span>}
            />
            <MetricCard
              label="Revenue"
              value="$12,345"
              icon={<span className="text-2xl">💰</span>}
            />
            <MetricCard
              label="Conversion"
              value="4.5%"
              icon={<span className="text-2xl">📈</span>}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <StatCard label="Bounce Rate" value="32%" />
            <StatCard label="Avg. Session" value="3m 45s" />
            <StatCard label="NPS" value="72" />
          </div>

          <div>
            <Tooltip text="This is extra info about the label">
              <button className="px-3 py-2 rounded-lg bg-gray-800 text-white">
                Hover for tooltip
              </button>
            </Tooltip>
          </div>
        </section>

        {/* Forms */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Form Elements</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <FileUpload label="Upload a file" />
            <Textarea label="Description" rows={4} />
          </div>
        </section>

        {/* Feedback */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Feedback Components</h2>
          <div className="flex flex-wrap items-center gap-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Skeleton</p>
              <Skeleton className="w-48 h-6" />
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Spinner</p>
              <Spinner />
            </div>
          </div>

          {/* Toast examples (fixed in the bottom-right corner of the screen) */}
          <Toast message="This is a success toast" type="success" />
          <Toast message="This is an error toast" type="error" />
        </section>

        {/* Layout components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Layout Components</h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <h3 className="font-semibold text-lg">Card Title</h3>
              <p className="text-gray-600 text-sm">
                This is an example of the `Card` layout component.
              </p>
            </Card>

            <button
              onClick={() => setModalOpen(true)}
              className="px-3 py-2 rounded-lg bg-blue-600 text-white"
            >
              Open Modal
            </button>
          </div>
        </section>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
          <h3 className="font-semibold text-lg">Modal Title</h3>
          <p className="text-gray-600 text-sm">
            This modal can be opened and closed.
          </p>
              </Modal>
              
        <div className="p-10 space-y-4">
        <button
            onClick={() => setFlash("success")}
            className="bg-green-600 text-white px-4 py-2 rounded"
        >
            Show Success
        </button>

        <button
            onClick={() => setFlash("error")}
            className="bg-red-600 text-white px-4 py-2 rounded"
        >
            Show Error
        </button>

        <button
            onClick={() => setFlash("warning")}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
            Show Warning
        </button>

        {flash === "success" && (
            <FlashMessage
            type="success"
            title="SUCCESS!"
            message="Thank you for your request."
            subMessage="Kindly check your email."
            buttonText="Continue"
            onClose={() => setFlash(null)}
            />
        )}

        {flash === "error" && (
            <FlashMessage
            type="error"
            title="ERROR!"
            message="We are unable to continue the process."
            subMessage="Please try again later."
            buttonText="Try Again"
            onClose={() => setFlash(null)}
            />
        )}

        {flash === "warning" && (
            <FlashMessage
            type="warning"
            title="WARNING!"
            message="Please check your form details."
            subMessage="Missing required fields."
            buttonText="Fix Now"
            onClose={() => setFlash(null)}
            />
        )}
        </div>

        {/* Toasts (always visible for demo) */}
        <Toast message="This is a success toast" type="success" />
        <Toast message="This is an error toast" type="error" />
      </div>
    </main>
  );
}