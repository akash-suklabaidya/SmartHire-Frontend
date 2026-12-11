"use client";

import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";
import { ApiError } from "@/lib/api/client";
import { createJob } from "@/lib/api/jobs";
import type { Job } from "@/types";

export interface CreateJobModalProps {
  open: boolean;
  token: string;
  onClose: () => void;
  onCreated: (job: Job) => void;
}

export function CreateJobModal({
  open,
  token,
  onClose,
  onCreated,
}: CreateJobModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleClose() {
    if (isSubmitting) {
      return;
    }
    setError(null);
    onClose();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setError("Please enter a job title.");
      return;
    }
    if (trimmedDescription.length < 20) {
      setError(
        "Please enter a job description (at least 20 characters) for AI candidate matching.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createJob(
        { title: trimmedTitle, description: trimmedDescription },
        token,
      );
      setTitle("");
      setDescription("");
      onCreated(created);
      onClose();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Unable to create job right now. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Create a job"
      description="SmartHire automatically embeds your job description for AI-powered candidate matching."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && <Alert variant="error">{error}</Alert>}

        <Input
          label="Job title"
          name="title"
          placeholder="e.g. Senior Java Backend Engineer"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          required
        />

        <Textarea
          label="Job description"
          name="description"
          rows={6}
          placeholder="Describe responsibilities, required skills, tech stack, and experience..."
          hint="Detailed skills and requirements improve AI semantic matching accuracy."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isSubmitting}
          required
        />

        <div className="flex flex-col-reverse gap-2.5 pt-2 lg:flex-row lg:items-center lg:justify-end lg:gap-3">
          <Button
            type="button"
            variant="tint"
            size="md"
            onClick={handleClose}
            disabled={isSubmitting}
            className="w-full lg:w-auto"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            loadingText="Publishing job..."
            className="w-full lg:w-auto"
          >
            Create job
          </Button>
        </div>
      </form>
    </Modal>
  );
}
