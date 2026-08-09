import {config} from "dotenv";
import {createGoogleGenerativeAI, GoogleGenerativeAIProviderMetadata} from "@ai-sdk/google";
import {z, ZodType} from "zod";
import {generateObject} from "ai";

config({
    path: '.env.ai',
});

const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMINI_KEY,
});

const gemini20Flash = google('gemini-2.0-flash');
const gemini20FlashWithGrounding = google('gemini-2.0-flash', {
    useSearchGrounding: true,
    dynamicRetrievalConfig: {
        mode: 'MODE_UNSPECIFIED',
    },
});

export const aiObjReq = async <T extends ZodType<unknown, z.ZodTypeDef, unknown>>(prompt: string, schema: T): Promise<z.infer<T>> => {
    const res = await generateObject({
        model: gemini20Flash,
        schema,
        prompt,
    });
    return res.object;
}

export const aiObjWithGroundingReq = async <T extends ZodType<unknown, z.ZodTypeDef, unknown>>(prompt: string, schema: T): Promise<{
    obj: z.infer<T>;
    grounding: GoogleGenerativeAIProviderMetadata['groundingMetadata'];
}> => {
    const res = await generateObject({
        model: gemini20FlashWithGrounding,
        schema,
        prompt,
    });

    const metadata = res.providerMetadata?.google as unknown as
        | GoogleGenerativeAIProviderMetadata
        | undefined;
    const groundingMetadata = metadata?.groundingMetadata;

    return {
        obj: res.object,
        grounding: groundingMetadata,
    };
}