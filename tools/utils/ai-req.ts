import {config} from "dotenv";
import {
    createGoogleGenerativeAI,
    GoogleLanguageModelOptions,
    GoogleProviderMetadata,
} from "@ai-sdk/google";
import {z, ZodType} from "zod";
import {generateText, Output} from "ai";

config({
    path: '.env.ai',
});

const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMINI_KEY,
});

const geminiPro = google('gemini-3.1-pro-preview');

const googleProviderOptions = {
    thinkingConfig: {
        thinkingLevel: 'low',
    },
} satisfies GoogleLanguageModelOptions;

export const aiObjReq = async <T extends ZodType<unknown, z.ZodTypeDef, unknown>>(prompt: string, schema: T): Promise<z.infer<T>> => {
    const res = await generateText({
        model: geminiPro,
        output: Output.object({schema}),
        prompt,
        providerOptions: {
            google: googleProviderOptions,
        },
    });
    return res.output;
}

export const aiObjWithGroundingReq = async <T extends ZodType<unknown, z.ZodTypeDef, unknown>>(prompt: string, schema: T): Promise<{
    obj: z.infer<T>;
    grounding: GoogleProviderMetadata['groundingMetadata'];
}> => {
    const groundedRes = await generateText({
        model: geminiPro,
        prompt,
        tools: {
            google_search: google.tools.googleSearch({}),
        },
        providerOptions: {
            google: googleProviderOptions,
        },
    });

    const res = await generateText({
        model: geminiPro,
        output: Output.object({schema}),
        prompt: `Convert the grounded research below to the requested structured output.
Preserve its findings and source URLs exactly. Do not add new claims or sources.

GROUNDED RESEARCH:
${groundedRes.text}

SEARCH SOURCES:
${JSON.stringify(groundedRes.sources, null, 2)}`,
        providerOptions: {
            google: googleProviderOptions,
        },
    });

    const metadata = groundedRes.providerMetadata?.google as unknown as GoogleProviderMetadata | undefined;
    const groundingMetadata = metadata?.groundingMetadata;

    return {
        obj: res.output,
        grounding: groundingMetadata,
    };
}
