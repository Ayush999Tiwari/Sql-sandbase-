const { z } = require("zod");

const columnSchema = z.object({
  columnName: z.string().min(1),
  dataType: z.string().min(1)
});

const sampleTableSchema = z.object({
  tableName: z.string().min(1),
  columns: z.array(columnSchema).min(1),
  rows: z.array(z.array(z.any())) 
});

const expectedOutputSchema = z.object({
  type: z.enum(["table", "single_value", "column", "count"]),
  value: z.any()
});
expectedQuery: z.string().min(5)

exports.createAssignmentSchema = z.object({
  title: z.string().min(3),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  question: z.string().min(5),
  sampleTables: z.array(sampleTableSchema).min(1),
  expectedOutput: expectedOutputSchema
});