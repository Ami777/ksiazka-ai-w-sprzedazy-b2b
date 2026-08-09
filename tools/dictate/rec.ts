import * as fs from "fs";
import * as WaveFile_ from "wavefile";
import {PvRecorder} from "@picovoice/pvrecorder-node";
import * as readline from "node:readline";
import * as rl from "node:readline/promises";
import OpenAI from "openai";
import {config} from "dotenv";

const WaveFile = (WaveFile_ as unknown as {default: typeof WaveFile_}).default.WaveFile;

config({
    path: '.env.ai',
})

let clb;

// Konfiguracja Whisper
const openai = new OpenAI({
    baseURL: "https://api.groq.com/openai/v1/",
    apiKey: process.env.GROQ_API_KEY,
});

let isRecording = false;

let audioDeviceIndex = null;

async function showInfo() {
    console.log('>>>> PRESS SPACE TO BEGIN RECORDING.');
    console.log('>>>> PRESS CTRL+C TO STOP PROCESS.');
}

async function showAudioDevices() {
    const devices = PvRecorder.getAvailableDevices();
    for (let i = 0; i < devices.length; i++) {
        console.log(`index: ${i}, device name: ${devices[i]}`)
    }

    audioDeviceIndex = Number(await rl.createInterface(process.stdin, process.stdout).question("Select device index: "))

    console.log('>>>> SELECTED AUDIO DEVICE.');

    showInfo();
}

async function transcribe() {
    console.log('>>>> TRANSCRIBING.');

    // Transkrybuj
    const transcription = await openai.audio.transcriptions.create({
        file: fs.createReadStream("transcript.wav"),
        model: "whisper-large-v3-turbo",
    });

    console.log(">>>> TRANSCRIPT:", transcription.text);

    await clb?.(transcription.text);

    showInfo();
}

async function runDemo() {
    const outputWavPath = 'transcript.wav';

    {
        const wav = new WaveFile();
        const frames = [];

        const frameLength = 512;
        const recorder = new PvRecorder(frameLength, audioDeviceIndex);
        console.log(`Using PvRecorder version: ${recorder.version}`);

        recorder.start();
        console.log(`Using device: ${recorder.getSelectedDevice()}`);

        console.log('>>>> RECORDING. PRESS SPACE TO STOP RECORDING.');

        isRecording = true;

        while (isRecording) {
            const frame = await recorder.read();
            if (outputWavPath) {
                frames.push(frame);
            }
        }

        if (outputWavPath) {
            const audioData = new Int16Array(recorder.frameLength * frames.length);
            for (let i = 0; i < frames.length; i++) {
                audioData.set(frames[i], i * recorder.frameLength);
            }

            wav.fromScratch(1, recorder.sampleRate, '16', audioData);
            fs.writeFileSync(outputWavPath, wav.toBuffer(), {

            });
        }

        console.log("Stopping...");
        recorder.release();
        await transcribe();
    }
}

// setup interrupt
process.stdin.on("keypress", async function (str, key) {
    if (audioDeviceIndex === null) {
        return;
    }

    if (key.name === 'space') {
        if (isRecording) {
            isRecording = false;
        } else {
            await runDemo();
        }
    }
});

export const recordNodeAudio = (_clb: (text: string) => Promise<void>) => {
    readline.emitKeypressEvents(process.stdin);

    if (process.stdin.setRawMode != null) {
        process.stdin.setRawMode(true);
    }

    clb = _clb;
    showAudioDevices()
};

