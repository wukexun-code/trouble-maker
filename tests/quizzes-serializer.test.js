const assert = require('assert')
const serializer = require('../framework/serializers/quizzes')

const options = serializer([], 'serialize')

assert(
  options.attributes.includes('totalQuestions'),
  'quiz serializer should expose totalQuestions so JSON:API emits total-questions'
)

