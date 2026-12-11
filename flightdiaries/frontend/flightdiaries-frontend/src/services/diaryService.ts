import axios from "axios";

import { z } from "zod";

import type {
  DiaryEntry,
  NonSensitiveDiaryEntry,
  NewDiaryEntry,
} from "../../../../backend/src/types.ts";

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

type DiaryServiceReturnValue<DataType> =
  | {
      success: true;
      data: DataType;
    }
  | {
      success: false;
      error: string[];
    };

export const addDiary = async (
  newDiary: NewDiaryEntry,
): Promise<DiaryServiceReturnValue<DiaryEntry>> => {
  try {
    return {
      success: true,
      data: (
        await axios.post<DiaryEntry>("/api/diaries", {
          weather: newDiary.weather,
          visibility: newDiary.visibility,
          date: newDiary.date,
          comment: newDiary.comment,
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

export const getDiaries = async (): Promise<
  DiaryServiceReturnValue<NonSensitiveDiaryEntry[]>
> => {
  try {
    return {
      success: true,
      data: (await axios.get<NonSensitiveDiaryEntry[]>("/api/diaries")).data,
    };
  } catch (error: unknown) {
    return {
      success: false,
      error: parseError(error),
    };
  }
};
