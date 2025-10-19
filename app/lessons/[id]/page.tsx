"use client"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle, Code, Play, BookOpen } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { CTAButton } from "@/components/cta-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import { toast } from "sonner"

// Lesson content database
const lessonsContent = {
  "1": {
    id: 1,
    title: "Getting Started with Arduino",
    description: "Learn the basics of Arduino programming and circuit design",
    difficulty: "Beginner",
    duration: "2 hours",
    sections: [
      {
        title: "Introduction to Arduino",
        content: `Arduino is an open-source electronics platform based on easy-to-use hardware and software. 
        It's designed for anyone making interactive projects. Arduino boards are able to read inputs - 
        light on a sensor, a finger on a button, or a Twitter message - and turn it into an output - 
        activating a motor, turning on an LED, publishing something online.`,
        code: `// Your first Arduino program
void setup() {
  // Initialize serial communication at 9600 bits per second
  Serial.begin(9600);
  // Print a welcome message
  Serial.println("Hello, Arduino!");
}

void loop() {
  // Put your main code here, to run repeatedly
  delay(1000);  // Wait for 1 second
}`
      },
      {
        title: "Understanding Digital I/O",
        content: `Digital pins can be used as both INPUT and OUTPUT. When configured as INPUT, they can read 
        digital signals (HIGH or LOW). When configured as OUTPUT, they can send digital signals to control 
        LEDs, motors, and other components.`,
        code: `// Control an LED with a button
const int buttonPin = 2;  // Button connected to pin 2
const int ledPin = 13;    // LED connected to pin 13

void setup() {
  pinMode(ledPin, OUTPUT);     // Set LED pin as output
  pinMode(buttonPin, INPUT);   // Set button pin as input
}

void loop() {
  int buttonState = digitalRead(buttonPin);  // Read button state
  
  if (buttonState == HIGH) {
    digitalWrite(ledPin, HIGH);  // Turn LED on
  } else {
    digitalWrite(ledPin, LOW);   // Turn LED off
  }
}`
      },
      {
        title: "Serial Communication",
        content: `Serial communication allows your Arduino to communicate with your computer and other devices. 
        It's essential for debugging and sending/receiving data. The Serial Monitor in the Arduino IDE lets 
        you see messages from your Arduino.`,
        code: `// Two-way serial communication example
void setup() {
  Serial.begin(9600);  // Start serial at 9600 baud
  Serial.println("Enter 'on' or 'off' to control the LED:");
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  if (Serial.available() > 0) {
    String command = Serial.readStringUntil('\\n');
    command.trim();  // Remove whitespace
    
    if (command == "on") {
      digitalWrite(LED_BUILTIN, HIGH);
      Serial.println("LED is ON");
    } else if (command == "off") {
      digitalWrite(LED_BUILTIN, LOW);
      Serial.println("LED is OFF");
    } else {
      Serial.println("Unknown command. Use 'on' or 'off'");
    }
  }
}`
      }
    ],
    quiz: [
      {
        question: "What does pinMode() function do?",
        options: [
          "Reads the value from a pin",
          "Configures a pin as INPUT or OUTPUT",
          "Writes a value to a pin",
          "Delays the program execution"
        ],
        correct: 1
      },
      {
        question: "What is the baud rate commonly used for Serial communication?",
        options: ["1200", "4800", "9600", "19200"],
        correct: 2
      }
    ]
  },
  "2": {
    id: 2,
    title: "LED Control & Patterns",
    description: "Master LED control and create beautiful light patterns",
    difficulty: "Beginner",
    duration: "1.5 hours",
    sections: [
      {
        title: "Basic LED Blinking",
        content: `LEDs are the "Hello World" of Arduino projects. Learn how to control LED brightness 
        and timing to create various effects. The classic blink sketch is where every Arduino journey begins!`,
        code: `// Classic LED blink with comments
const int ledPin = 13;  // Most Arduinos have an LED on pin 13

void setup() {
  pinMode(ledPin, OUTPUT);  // Configure pin as output
}

void loop() {
  digitalWrite(ledPin, HIGH);  // Turn LED on
  delay(1000);                 // Wait 1 second
  digitalWrite(ledPin, LOW);   // Turn LED off
  delay(1000);                 // Wait 1 second
}`
      },
      {
        title: "PWM and LED Fading",
        content: `PWM (Pulse Width Modulation) allows us to control the brightness of LEDs. By rapidly 
        turning the LED on and off, we can simulate different brightness levels.`,
        code: `// Fade LED in and out using PWM
const int ledPin = 9;  // PWM pin (marked with ~)
int brightness = 0;
int fadeAmount = 5;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  analogWrite(ledPin, brightness);  // Set LED brightness
  
  brightness = brightness + fadeAmount;  // Change brightness
  
  // Reverse direction at the ends
  if (brightness <= 0 || brightness >= 255) {
    fadeAmount = -fadeAmount;
  }
  
  delay(30);  // Wait 30 milliseconds
}`
      },
      {
        title: "LED Pattern Sequences",
        content: `Create complex patterns by controlling multiple LEDs in sequence. This teaches you about 
        arrays, loops, and timing - fundamental programming concepts.`,
        code: `// LED chaser effect with 6 LEDs
const int ledPins[] = {2, 3, 4, 5, 6, 7};  // LED pins array
const int numLeds = 6;
int delayTime = 100;  // Speed of chase

void setup() {
  for (int i = 0; i < numLeds; i++) {
    pinMode(ledPins[i], OUTPUT);  // Set all pins as outputs
  }
}

void loop() {
  // Forward chase
  for (int i = 0; i < numLeds; i++) {
    digitalWrite(ledPins[i], HIGH);
    delay(delayTime);
    digitalWrite(ledPins[i], LOW);
  }
  
  // Backward chase
  for (int i = numLeds - 1; i >= 0; i--) {
    digitalWrite(ledPins[i], HIGH);
    delay(delayTime);
    digitalWrite(ledPins[i], LOW);
  }
}`
      }
    ],
    quiz: [
      {
        question: "Which Arduino function is used for PWM output?",
        options: ["digitalWrite()", "analogWrite()", "digitalRead()", "analogRead()"],
        correct: 1
      },
      {
        question: "What is the valid range for PWM brightness values?",
        options: ["0-100", "0-255", "0-1023", "0-5"],
        correct: 1
      }
    ]
  },
  "3": {
    id: 3,
    title: "Sensor Integration",
    description: "Learn to work with various sensors and data collection",
    difficulty: "Intermediate",
    duration: "3 hours",
    sections: [
      {
        title: "Reading Analog Sensors",
        content: `Analog sensors provide varying voltage levels that Arduino can read and interpret. 
        Learn how to read sensor values and convert them to meaningful data.`,
        code: `// Reading a potentiometer or analog sensor
const int sensorPin = A0;  // Analog input pin
int sensorValue = 0;

void setup() {
  Serial.begin(9600);  // Initialize serial communication
}

void loop() {
  sensorValue = analogRead(sensorPin);  // Read analog value (0-1023)
  
  // Convert to voltage (0-5V)
  float voltage = sensorValue * (5.0 / 1023.0);
  
  // Print values
  Serial.print("Sensor Value: ");
  Serial.print(sensorValue);
  Serial.print(" | Voltage: ");
  Serial.println(voltage);
  
  delay(500);  // Read twice per second
}`
      },
      {
        title: "Temperature Sensing",
        content: `The TMP36 temperature sensor provides analog output that varies with temperature. 
        Learn to convert sensor readings to actual temperature values.`,
        code: `// TMP36 Temperature Sensor
const int tempPin = A0;

void setup() {
  Serial.begin(9600);
  Serial.println("Temperature Monitor Started");
}

void loop() {
  int reading = analogRead(tempPin);
  
  // Convert to voltage
  float voltage = reading * 5.0 / 1024.0;
  
  // Convert to temperature in Celsius
  float temperatureC = (voltage - 0.5) * 100.0;
  
  // Convert to Fahrenheit
  float temperatureF = (temperatureC * 9.0 / 5.0) + 32.0;
  
  Serial.print("Temperature: ");
  Serial.print(temperatureC);
  Serial.print("°C | ");
  Serial.print(temperatureF);
  Serial.println("°F");
  
  delay(1000);
}`
      },
      {
        title: "Motion Detection with PIR",
        content: `PIR (Passive Infrared) sensors detect motion by measuring changes in infrared light. 
        Perfect for security systems and automatic lighting.`,
        code: `// PIR Motion Sensor
const int pirPin = 2;      // PIR sensor pin
const int ledPin = 13;     // LED pin
int motionState = LOW;     // Current state
int lastState = LOW;       // Previous state

void setup() {
  pinMode(pirPin, INPUT);
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("Motion Detector Ready");
  delay(2000);  // Calibration time
}

void loop() {
  motionState = digitalRead(pirPin);
  
  if (motionState == HIGH) {
    digitalWrite(ledPin, HIGH);
    
    if (lastState == LOW) {
      Serial.println("Motion detected!");
      lastState = HIGH;
    }
  } else {
    digitalWrite(ledPin, LOW);
    
    if (lastState == HIGH) {
      Serial.println("Motion ended.");
      lastState = LOW;
    }
  }
}`
      }
    ],
    quiz: [
      {
        question: "What is the range of values returned by analogRead()?",
        options: ["0-255", "0-1023", "0-5V", "0-100"],
        correct: 1
      },
      {
        question: "What does PIR stand for?",
        options: [
          "Powered Infrared Receiver",
          "Passive Infrared Sensor",
          "Programmable Input Reader",
          "Proximity Infrared"
        ],
        correct: 1
      }
    ]
  }
}

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const lessonId = params.id as string
  const lesson = lessonsContent[lessonId as keyof typeof lessonsContent]
  
  const [currentSection, setCurrentSection] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [score, setScore] = useState(0)

  if (!lesson) {
    return (
      <PageLayout>
        <PremiumCard className="p-12 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Lesson Not Found
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            This lesson doesn't exist yet. More lessons coming soon!
          </p>
          <CTAButton href="/lessons">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Lessons
          </CTAButton>
        </PremiumCard>
      </PageLayout>
    )
  }

  const progress = showQuiz 
    ? 100 
    : ((currentSection + 1) / lesson.sections.length) * 100

  const handleNext = () => {
    if (currentSection < lesson.sections.length - 1) {
      setCurrentSection(currentSection + 1)
    } else {
      setShowQuiz(true)
    }
  }

  const handlePrevious = () => {
    if (showQuiz) {
      setShowQuiz(false)
    } else if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
    }
  }

  const handleQuizSubmit = () => {
    let correct = 0
    lesson.quiz.forEach((q, index) => {
      if (quizAnswers[index] === q.correct) {
        correct++
      }
    })
    setScore(correct)
    setQuizCompleted(true)
    
    const percentage = (correct / lesson.quiz.length) * 100
    if (percentage >= 70) {
      toast.success(`Great job! You scored ${percentage}%`)
    } else {
      toast.info(`You scored ${percentage}%. Review the material and try again!`)
    }
  }

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success("Code copied to clipboard!")
  }

  const openInGenerator = (code: string) => {
    const encodedCode = encodeURIComponent(code)
    router.push(`/code-generator?code=${encodedCode}`)
  }

  return (
    <PageLayout>
      {/* Header */}
      <div className="mb-8">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/lessons')}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Lessons
        </Button>
        
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              {lesson.title}
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              {lesson.description}
            </p>
          </div>
          <div className="flex space-x-2">
            <Badge variant="outline">{lesson.difficulty}</Badge>
            <Badge variant="outline">{lesson.duration}</Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600 dark:text-slate-400">
              {showQuiz ? 'Quiz' : `Section ${currentSection + 1} of ${lesson.sections.length}`}
            </span>
            <span className="text-slate-900 dark:text-white font-medium">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Content */}
      {!showQuiz ? (
        <PremiumCard className="p-8 mb-8" glow>
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">
                {currentSection + 1}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {lesson.sections[currentSection].title}
              </h2>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {lesson.sections[currentSection].content}
            </p>
          </div>

          {/* Code Block */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Code className="h-5 w-5 text-indigo-500" />
                <h3 className="font-semibold text-slate-900 dark:text-white">Example Code</h3>
              </div>
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyCode(lesson.sections[currentSection].code)}
                >
                  Copy
                </Button>
                <Button 
                  size="sm"
                  onClick={() => openInGenerator(lesson.sections[currentSection].code)}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Try in Editor
                </Button>
              </div>
            </div>
            <pre className="bg-slate-950 dark:bg-slate-900 rounded-xl p-6 overflow-x-auto">
              <code className="text-sm text-slate-300 font-mono">
                {lesson.sections[currentSection].code}
              </code>
            </pre>
          </div>
        </PremiumCard>
      ) : (
        <PremiumCard className="p-8 mb-8" glow>
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-purple-500" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Quiz Time!
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Test your knowledge of this lesson. You need 70% to pass.
            </p>
          </div>

          {/* Quiz Questions */}
          <div className="space-y-6">
            {lesson.quiz.map((q, qIndex) => (
              <div key={qIndex} className="space-y-3">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {qIndex + 1}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((option, oIndex) => (
                    <label
                      key={oIndex}
                      className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        quizAnswers[qIndex] === oIndex
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      } ${
                        quizCompleted && q.correct === oIndex
                          ? 'border-green-500 bg-green-50 dark:bg-green-950/20'
                          : ''
                      } ${
                        quizCompleted && quizAnswers[qIndex] === oIndex && q.correct !== oIndex
                          ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
                          : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        checked={quizAnswers[qIndex] === oIndex}
                        onChange={() => {
                          if (!quizCompleted) {
                            const newAnswers = [...quizAnswers]
                            newAnswers[qIndex] = oIndex
                            setQuizAnswers(newAnswers)
                          }
                        }}
                        disabled={quizCompleted}
                        className="text-indigo-600"
                      />
                      <span className="text-slate-700 dark:text-slate-300">{option}</span>
                      {quizCompleted && q.correct === oIndex && (
                        <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                      )}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quiz Results */}
          {quizCompleted && (
            <div className={`mt-6 p-6 rounded-xl ${
              (score / lesson.quiz.length) >= 0.7
                ? 'bg-green-50 dark:bg-green-950/20 border-2 border-green-200 dark:border-green-800'
                : 'bg-yellow-50 dark:bg-yellow-950/20 border-2 border-yellow-200 dark:border-yellow-800'
            }`}>
              <h3 className="text-xl font-bold mb-2">
                {(score / lesson.quiz.length) >= 0.7 ? '🎉 Congratulations!' : '📚 Keep Learning!'}
              </h3>
              <p className="text-lg mb-4">
                You scored {score} out of {lesson.quiz.length} ({Math.round((score / lesson.quiz.length) * 100)}%)
              </p>
              {(score / lesson.quiz.length) >= 0.7 ? (
                <p>You've mastered this lesson! Ready for the next challenge?</p>
              ) : (
                <p>Review the lesson material and try again to improve your score.</p>
              )}
            </div>
          )}

          {/* Quiz Submit Button */}
          {!quizCompleted && (
            <Button
              onClick={handleQuizSubmit}
              disabled={quizAnswers.length !== lesson.quiz.length}
              className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
              size="lg"
            >
              Submit Quiz
            </Button>
          )}
        </PremiumCard>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentSection === 0 && !showQuiz}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        
        {!showQuiz ? (
          <Button
            onClick={handleNext}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
          >
            {currentSection < lesson.sections.length - 1 ? 'Next Section' : 'Take Quiz'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : quizCompleted && (score / lesson.quiz.length) >= 0.7 && parseInt(lessonId) < 3 ? (
          <Button
            onClick={() => router.push(`/lessons/${parseInt(lessonId) + 1}`)}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
          >
            Next Lesson
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : quizCompleted ? (
          <Button
            onClick={() => router.push('/lessons')}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
          >
            Back to Lessons
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </PageLayout>
  )
}

