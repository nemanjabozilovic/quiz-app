import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Quiz App API',
    version: '1.0.0',
    description: 'API documentation for Quiz App application',
  },
  servers: [
    {
      url: 'http://localhost:5726',
      description: 'Development server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      RegisterInput: {
        type: 'object',
        properties: {
          username: {
            type: 'string',
            minLength: 3,
            maxLength: 50,
          },
          email: {
            type: 'string',
            format: 'email',
            maxLength: 254,
          },
          password: {
            type: 'string',
            minLength: 6,
            description: 'Password must be at least 6 characters long, contain at least one number, and at least one special character',
            pattern: '^(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{6,}$',
          },
        },
        required: ['username', 'password'],
      },
      LoginInput: {
        type: 'object',
        properties: {
          username: {
            type: 'string',
          },
          password: {
            type: 'string',
          },
        },
        required: ['username', 'password'],
      },
      AuthResponse: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
          },
          username: {
            type: 'string',
          },
          role: {
            type: 'string',
            enum: ['USER', 'ADMIN'],
          },
        },
      },
      LoginResponse: {
        type: 'object',
        properties: {
          token: {
            type: 'string',
          },
          user: {
            $ref: '#/components/schemas/AuthResponse',
          },
        },
      },
      StartQuizInput: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
          },
        },
      },
      StartQuizResponse: {
        type: 'object',
        properties: {
          attemptId: {
            type: 'string',
            format: 'uuid',
          },
          totalQuestions: {
            type: 'number',
          },
        },
      },
      QuestionResponse: {
        type: 'object',
        properties: {
          attemptId: {
            type: 'string',
            format: 'uuid',
          },
          position: {
            type: 'number',
          },
          question: {
            type: 'object',
            properties: {
              id: {
                type: 'string',
                format: 'uuid',
              },
              promptText: {
                type: 'string',
                nullable: true,
              },
              promptImageUrl: {
                type: 'string',
                nullable: true,
              },
              category: {
                type: 'string',
              },
            },
          },
          options: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: {
                  type: 'string',
                  format: 'uuid',
                },
                label: {
                  type: 'string',
                },
                text: {
                  type: 'string',
                },
              },
            },
          },
          alreadyAnswered: {
            type: 'boolean',
          },
        },
      },
      SubmitAnswerInput: {
        type: 'object',
        properties: {
          questionId: {
            type: 'string',
            format: 'uuid',
          },
          selectedOptionId: {
            type: 'string',
            format: 'uuid',
          },
        },
        required: ['questionId', 'selectedOptionId'],
      },
      SubmitAnswerResponse: {
        type: 'object',
        properties: {
          correct: {
            type: 'boolean',
          },
          correctCount: {
            type: 'number',
          },
          score: {
            type: 'number',
          },
          nextPosition: {
            type: 'number',
            nullable: true,
          },
          correctOptionId: {
            type: 'string',
            format: 'uuid',
            nullable: true,
            description: 'ID of the correct answer option',
          },
        },
      },
      FinishQuizResponse: {
        type: 'object',
        properties: {
          attemptId: {
            type: 'string',
            format: 'uuid',
          },
          status: {
            type: 'string',
          },
          correctCount: {
            type: 'number',
          },
          score: {
            type: 'number',
            description: 'Total points scored (correctCount * 10)',
          },
          totalQuestions: {
            type: 'number',
            description: 'Total number of questions in the quiz',
          },
          finishedAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      ScoreboardItem: {
        type: 'object',
        properties: {
          username: {
            type: 'string',
          },
          score: {
            type: 'number',
          },
          correctCount: {
            type: 'number',
          },
          playedAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      ScoreboardResponse: {
        type: 'object',
        properties: {
          items: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/ScoreboardItem',
            },
          },
        },
      },
      CreateQuestionInput: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            maxLength: 50,
          },
          difficulty: {
            type: 'number',
            minimum: 1,
            maximum: 5,
          },
          promptText: {
            type: 'string',
          },
          promptImageUrl: {
            type: 'string',
            format: 'uri',
          },
          explanation: {
            type: 'string',
          },
          options: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                label: {
                  type: 'string',
                  pattern: '^[A-D]$',
                },
                text: {
                  type: 'string',
                },
                isCorrect: {
                  type: 'boolean',
                },
              },
            },
            minItems: 4,
            maxItems: 4,
          },
        },
        required: ['category', 'difficulty', 'options'],
      },
      CreateQuestionResponse: {
        type: 'object',
        properties: {
          questionId: {
            type: 'string',
            format: 'uuid',
          },
        },
      },
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: {
              message: {
                type: 'string',
              },
              code: {
                type: 'string',
              },
            },
          },
        },
      },
    },
  },
  paths: {
    '/api/auth/register': {
      post: {
        summary: 'Register a new user',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/RegisterInput',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'User successfully registered',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/AuthResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/api/auth/login': {
      post: {
        summary: 'Login user and get JWT token',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/LoginInput',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Login successful',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/LoginResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Invalid credentials',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
      '/api/auth/me': {
        get: {
          summary: 'Get current authenticated user',
          tags: ['Authentication'],
          security: [{ bearerAuth: [] }],
          responses: {
            '200': {
              description: 'User information retrieved successfully',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/AuthResponse',
                  },
                },
              },
            },
            '401': {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/quiz/start': {
      post: {
        summary: 'Start a new quiz',
        tags: ['Quiz'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/StartQuizInput',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Quiz started successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/StartQuizResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/api/quiz/{attemptId}/question': {
      get: {
        summary: 'Get question by position in quiz attempt',
        tags: ['Quiz'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'attemptId',
            required: true,
            schema: {
              type: 'string',
              format: 'uuid',
            },
            description: 'Quiz attempt ID',
          },
          {
            in: 'query',
            name: 'position',
            required: true,
            schema: {
              type: 'integer',
              minimum: 1,
            },
            description: 'Question position (1-based)',
          },
        ],
        responses: {
          '200': {
            description: 'Question retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/QuestionResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '404': {
            description: 'Question not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/api/quiz/{attemptId}/answer': {
      post: {
        summary: 'Submit answer to a question',
        tags: ['Quiz'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'attemptId',
            required: true,
            schema: {
              type: 'string',
              format: 'uuid',
            },
            description: 'Quiz attempt ID',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/SubmitAnswerInput',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Answer submitted successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SubmitAnswerResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/api/quiz/{attemptId}/finish': {
      post: {
        summary: 'Finish a quiz attempt',
        tags: ['Quiz'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'attemptId',
            required: true,
            schema: {
              type: 'string',
              format: 'uuid',
            },
            description: 'Quiz attempt ID',
          },
        ],
        responses: {
          '200': {
            description: 'Quiz finished successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/FinishQuizResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
    '/api/scoreboard': {
      get: {
        summary: 'Get scoreboard with top scores',
        tags: ['Scoreboard'],
        parameters: [
          {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              default: 50,
              minimum: 1,
              maximum: 100,
            },
            description: 'Maximum number of scores to return',
          },
        ],
        responses: {
          '200': {
            description: 'Scoreboard retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ScoreboardResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
        },
      },
    },
      '/api/quiz/categories': {
        get: {
          summary: 'Get all available quiz categories',
          tags: ['Quiz'],
          responses: {
            '200': {
              description: 'Categories retrieved successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        name: {
                          type: 'string',
                        },
                        questionCount: {
                          type: 'number',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      '/api/admin/categories': {
        get: {
          summary: 'Get all categories with question counts (Admin only)',
          tags: ['Admin'],
          security: [{ bearerAuth: [] }],
          responses: {
            '200': {
              description: 'Categories retrieved successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        name: {
                          type: 'string',
                        },
                        questionCount: {
                          type: 'number',
                        },
                      },
                    },
                  },
                },
              },
            },
            '401': {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '403': {
              description: 'Forbidden - Admin access required',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
          },
        },
      },
      '/api/admin/categories/{category}/questions': {
        get: {
          summary: 'Get all questions in a category (Admin only)',
          tags: ['Admin'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'category',
              required: true,
              schema: {
                type: 'string',
              },
              description: 'Category name',
            },
          ],
          responses: {
            '200': {
              description: 'Questions retrieved successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: {
                          type: 'string',
                          format: 'uuid',
                        },
                        category: {
                          type: 'string',
                        },
                        difficulty: {
                          type: 'number',
                        },
                        promptText: {
                          type: 'string',
                          nullable: true,
                        },
                        promptImageUrl: {
                          type: 'string',
                          nullable: true,
                        },
                        explanation: {
                          type: 'string',
                          nullable: true,
                        },
                        isActive: {
                          type: 'boolean',
                        },
                        answerOptions: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              id: {
                                type: 'string',
                                format: 'uuid',
                              },
                              label: {
                                type: 'string',
                              },
                              optionText: {
                                type: 'string',
                              },
                              isCorrect: {
                                type: 'boolean',
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            '401': {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '403': {
              description: 'Forbidden - Admin access required',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
          },
        },
      },
      '/api/admin/questions': {
        post: {
          summary: 'Create a new quiz question (Admin only)',
          tags: ['Admin'],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/CreateQuestionInput',
                },
              },
            },
          },
          responses: {
            '201': {
              description: 'Question created successfully',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/CreateQuestionResponse',
                  },
                },
              },
            },
            '400': {
              description: 'Bad request',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '401': {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '403': {
              description: 'Forbidden - Admin access required',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
          },
        },
      },
      '/api/admin/categories/{categoryName}': {
        delete: {
          summary: 'Delete a category and all its questions (Admin only)',
          tags: ['Admin'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'categoryName',
              in: 'path',
              required: true,
              schema: {
                type: 'string',
              },
              description: 'Name of the category to delete',
            },
          ],
          responses: {
            '200': {
              description: 'Category deleted successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      deletedCount: {
                        type: 'number',
                        description: 'Number of questions deleted',
                      },
                      categoryName: {
                        type: 'string',
                      },
                    },
                  },
                },
              },
            },
            '401': {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '403': {
              description: 'Forbidden - Admin access required',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '404': {
              description: 'Category not found',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
          },
        },
      },
      '/api/admin/questions/{questionId}': {
        delete: {
          summary: 'Delete a question (Admin only)',
          tags: ['Admin'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'questionId',
              in: 'path',
              required: true,
              schema: {
                type: 'string',
                format: 'uuid',
              },
              description: 'ID of the question to delete',
            },
          ],
          responses: {
            '200': {
              description: 'Question deleted successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      message: {
                        type: 'string',
                      },
                      questionId: {
                        type: 'string',
                        format: 'uuid',
                      },
                    },
                  },
                },
              },
            },
            '401': {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '403': {
              description: 'Forbidden - Admin access required',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
            '404': {
              description: 'Question not found',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error',
                  },
                },
              },
            },
          },
        },
      },
  },
};

export { swaggerSpec };
