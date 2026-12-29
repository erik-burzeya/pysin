# 1. Creating a digital audio signal
from numpy import sin, pi, linspace
frequency =  523.251
sample_rate = 44100
duration = 2
A = 1.0

t = linspace(0, duration, num=sample_rate * duration, endpoint=False)

xt = A * sin(2 * pi * frequency * t)


# 2. Converting to an audio format
samples = (xt * 32767).astype('int16')


# 3. Creating a WAV file
import wave
with wave.open("sounds/C5.wav", "w") as file:
    file.setnchannels(1)
    file.setsampwidth(2)
    file.setframerate(sample_rate)
    file.writeframes(samples.tobytes())