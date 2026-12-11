import axios from "axios";

import { z } from "zod";

import type { DiaryEntry } from "../../../../backend/src/types.ts";

const ZodErrorResponseSchema = z.object({
  error: z.array(
    z.object({
      path: z.array(z.union([z.string(), z.number()])),
      message: z.string(),
    }),
  ),
});

const parseError = (error: unknown): string[] => {
  if (axios.isAxiosError(error) && error.response != null) {
    const parseResult = ZodErrorResponseSchema.safeParse(error.response.data);
    if (parseResult.success) {
      return parseResult.data.error.map(
        (issue) => `${issue.path.join(".")}: ${issue.message}`,
      );
    }
  }
  if (error instanceof Error && error.message != null) {
    return [error.message];
  }
  return ["Unknown error"];
};

type AddDiaryReturnValue =
  | {
      success: true;
      data: DiaryEntry;
    }
  | {
      success: false;
      error: string[];
    };

export const addDiary = async (
  date: string,
  weather: string,
  visibility: string,
  comment: string,
): Promise<AddDiaryReturnValue> => {
  try {
    return {
      success: true,
      data: (
        await axios.post<DiaryEntry>("/api/diaries", {
          weather: weather,
          visibility: visibility,
          date: date,
          comment: comment,
        })
      ).data,
    };
  } catch (error: unknown) {
    return {
      success: false,
      error: parseError(error),
    };
  }
};
