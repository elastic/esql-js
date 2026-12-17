/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import type { PromQLAstQueryExpression } from './promql_types';

/**
 * @deprecated A full query AST is represented by {@link ESQLAstQueryExpression} type.
 */
export type ESQLAst = ESQLAstCommand[];

export type ESQLAstCommand =
  | ESQLCommand
  | ESQLAstJoinCommand
  | ESQLAstChangePointCommand
  | ESQLAstRerankCommand
  | ESQLAstCompletionCommand
  | ESQLAstFuseCommand
  | ESQLAstForkCommand
  | ESQLAstUriPartsCommand
  | ESQLAstTsInfoCommand
  | ESQLAstMetricsInfoCommand
  | ESQLAstUserAgentCommand
  | ESQLAstIpLocationCommand
  | ESQLAstRegisteredDomainCommand
  | ESQLAstHighlightCommand
  | ESQLAstDenseVectorCommand
  | ESQLAstFillNullCommand
  | ESQLAstIntoCommand
  | ESQLAstEqlCommand
  | ESQLAstExternalCommand;

export type ESQLAstAllCommands = ESQLAstCommand | ESQLAstHeaderCommand;

export type ESQLAstNode = ESQLAstCommand | ESQLAstHeaderCommand | ESQLAstExpression | ESQLAstItem;

/**
 * Represents an *expression* in the AST.
 */
export type ESQLAstExpression = ESQLSingleAstItem;

export type ESQLSingleAstItem =
  | ESQLAstQueryExpression
  | ESQLFunction
  | ESQLCommandOption
  | ESQLSource
  | ESQLParens
  | ESQLColumn
  | ESQLDatePeriodLiteral
  | ESQLTimeDurationLiteral
  | ESQLList
  | ESQLLiteral
  | ESQLIdentifier
  | ESQLInlineCast
  | ESQLOrderExpression
  | ESQLUnknownItem
  | ESQLMap
  | ESQLMapEntry
  | ESQLLambda
  | PromQLAstQueryExpression;

/**
 * A field is either an index field `this.is.field`, or it is a field assignment
 * `new_field = 123`, in which case it is a binary expression with "=" operator.
 *
 * Also, a field can be specified as a parameter.
 *
 * ```
 * EVAL this.is.a.nested.field
 * EVAL new_field = 123
 * EVAL ?param
 * EVAL ?param = 123
 * ```
 */
export type ESQLAstField = ESQLColumn | ESQLBinaryExpression | ESQLAstExpression | ESQLParam;

/**
 * An array of AST nodes represents different things in different contexts.
 * For example, in command top level arguments it is treated as an "assignment expression".
 */
export type ESQLAstItem = ESQLSingleAstItem | ESQLAstItem[];

export type ESQLAstNodeWithArgs = ESQLCommand | ESQLCommandOption | ESQLFunction;
export type ESQLAstNodeWithChildren = ESQLAstNodeWithArgs | ESQLList;

/**
 * *Proper* are nodes which are objects with `type` property, once we get rid
 * of the nodes which are plain arrays, all nodes will be *proper* and we can
 * remove this type.
 */
export type ESQLProperNode = ESQLAstExpression | ESQLAstCommand | ESQLAstHeaderCommand;

export interface ESQLLocation {
  min: number;
  max: number;
}

/**
 * Node fields which are available only when the node is minted by the parser.
 * When creating nodes manually, these fields are not available.
 */
export interface AstNodeParserFields {
  text: string;
  location: ESQLLocation;
  incomplete: boolean;
}

export interface ESQLAstBaseItem<Name = string> extends AstNodeParserFields {
  name: Name;
  formatting?: ESQLAstNodeFormatting;
}

/**
 * Contains optional formatting information used by the pretty printer.
 */
export interface ESQLAstNodeFormatting {
  top?: ESQLAstComment[];
  left?: ESQLAstCommentMultiLine[];
  right?: ESQLAstCommentMultiLine[];
  rightSingleLine?: ESQLAstCommentSingleLine;
  bottom?: ESQLAstComment[];
}

export interface ESQLCommand<Name = string> extends ESQLAstBaseItem<Name> {
  type: 'command';

  /**
   * The subtype of the command. For example, the `JOIN` command can be: (1)
   * LOOKUP JOIN, (2) LEFT JOIN, (3) RIGHT JOIN.
   */
  commandType?: string;

  args: ESQLAstItem[];
}

export interface ESQLAstJoinCommand extends ESQLCommand<'join'> {
  commandType: 'lookup' | 'left' | 'right';
}

export interface ESQLAstChangePointCommand extends ESQLCommand<'change_point'> {
  value: ESQLColumn;
  key?: ESQLColumn;
  target?: {
    type: ESQLColumn;
    pvalue: ESQLColumn;
  };
}

export interface ESQLAstCompletionCommand extends ESQLCommand<'completion'> {
  prompt: ESQLAstExpression;
  inferenceId: ESQLLiteral;
  targetField?: ESQLColumn;
}

export interface ESQLAstFuseCommand extends ESQLCommand<'fuse'> {
  fuseType?: ESQLIdentifier;
}

export interface ESQLAstRerankCommand extends ESQLCommand<'rerank'> {
  query: ESQLLiteral;
  fields: ESQLAstField[];
  targetField?: ESQLColumn;
  inferenceId: ESQLLiteral | undefined;
}

export interface ESQLAstForkCommand extends ESQLCommand<'fork'> {
  args: ESQLForkParens[];
}

export interface ESQLAstMmrCommand extends ESQLCommand<'mmr'> {
  queryVector?: ESQLSingleAstItem;
  diversifyField: ESQLSingleAstItem;
  limit: ESQLSingleAstItem;
  namedParameters?: ESQLSingleAstItem;
}

export interface ESQLAstUriPartsCommand extends ESQLCommand<'uri_parts'> {
  targetField: ESQLColumn;
  expression?: ESQLAstExpression;
}

export interface ESQLAstTsInfoCommand extends ESQLCommand<'ts_info'> {}

export interface ESQLAstMetricsInfoCommand extends ESQLCommand<'metrics_info'> {}

export interface ESQLAstUserAgentCommand extends ESQLCommand<'user_agent'> {
  targetField: ESQLColumn;
  expression?: ESQLAstExpression;
  namedParameters?: ESQLSingleAstItem;
}

export interface ESQLAstIpLocationCommand extends ESQLCommand<'ip_location'> {
  targetField: ESQLColumn;
  expression?: ESQLAstExpression;
  namedParameters?: ESQLSingleAstItem;
}

export interface ESQLAstRegisteredDomainCommand extends ESQLCommand<'registered_domain'> {
  targetField: ESQLColumn;
  expression?: ESQLAstExpression;
}

export interface ESQLAstHighlightCommand extends ESQLCommand<'highlight'> {
  prefix?: ESQLStringLiteral;
  queryExpression?: ESQLAstExpression;
  highlightFields?: Array<ESQLColumn | ESQLParam | ESQLIdentifier>;

  /**
   * @todo This should be {@link ESQLMap} type.
   */
  namedParameters?: ESQLSingleAstItem;
}

export interface ESQLAstFillNullCommand extends ESQLCommand<'fillnull'> {
  value?: ESQLLiteral | ESQLParam | ESQLIdentifier;
  fields: Array<ESQLColumn | ESQLParam | ESQLIdentifier>;
}

/**
 * Represents an INTO command, which writes the query results into a destination index.
 *
 * ```
 * INTO <destination> [WITH { "<option>": <value>, ... }]
 * ```
 */
export interface ESQLAstIntoCommand extends ESQLCommand<'into'> {
  destination?: ESQLSource;
  namedParameters?: ESQLMap;
}

/**
 * Represents an EQL source command, which runs an EQL query against the given
 * index patterns.
 *
 * ```
 * EQL <index>[, <index>...] "<eql query>" [METADATA <field>, ...] [WITH { "<option>": <value>, ... }]
 * ```
 */
export interface ESQLAstEqlCommand extends ESQLCommand<'eql'> {
  sources: ESQLSource[];
  query?: ESQLStringLiteral | ESQLParam;
  metadataFields?: ESQLColumn[];
  namedParameters?: ESQLMap;
}

export interface ESQLAstDenseVectorCommand extends ESQLCommand<'dense_vector'> {
  fields: ESQLColumn[];
  targetField?: ESQLColumn;
  suffix?: ESQLStringLiteral;
  namedParameters?: ESQLMap;
}

/**
 * Represents an EXTERNAL source command.
 *
 * ```
 * EXTERNAL "s3://bucket/file.parquet" WITH { "key": "value" }
 * ```
 */
export interface ESQLAstExternalCommand extends ESQLCommand<'external'> {
  source?: ESQLStringLiteral | ESQLParam;
  namedParameters?: ESQLMap;
}

/**
 * Represents a PROMQL command.
 *
 * ```
 * PROMQL query
 * PROMQL ( name = )? ( query )
 * PROMQL key1=value1 key2=value2... query
 * PROMQL key1=value1 key2=value2... ( name = )? ( query )
 * ```
 *
 * - Optional params use assignment syntax: "key = value"
 * - Optional `name` assignment before parentheses: name = ( query )
 * - Query can be specified without parentheses
 */
export interface ESQLAstPromqlCommand extends ESQLCommand<'promql'> {
  params?: ESQLMap;
  query?: ESQLAstPromqlCommandQuery;
  args: ESQLAstPromqlCommandArgs;
}

export type ESQLAstPromqlCommandArgs =
  /** With params map and query */
  | [params: ESQLMap, query: ESQLAstPromqlCommandQuery]

  /** Query only, without params */
  | [query: ESQLAstPromqlCommandQuery]

  /** Below versions are in case the command is `.incomplete: true`. */
  | [params: ESQLMap]
  | [];

export type ESQLAstPromqlCommandQuery =
  /** query */
  | ESQLAstPromqlQuery

  /** ( query ) */
  | ESQLParens

  /** name = ( query ) */
  | ESQLBinaryExpression<'='>

  /** ?param */
  | ESQLParamLiteral;

/**
 * This will be replaced in the future with a proper PROMQL query AST.
 * For now, we just represent the query as an "unknown" node.
 */
export type ESQLAstPromqlQuery = PromQLAstQueryExpression;

/**
 * A `name = value;` instruction placed before the main query, stored in
 * `ESQLAstQueryExpression.header` in source order. Discriminate by `name`:
 *
 * - `SET` binds a query setting: `SET name = value;`
 * - `LET` binds a subquery to a name: `LET name = (subquery);`
 *
 * Example:
 *
 * ```
 * SET setting1 = "value1";
 * LET name = (FROM index | LIMIT 10);
 * FROM name
 * ```
 */
export interface ESQLAstHeaderCommand<
  Name extends string = string,
  Arg = ESQLAstExpression,
> extends ESQLAstBaseItem {
  type: 'header-command';

  /** Name of the command */
  name: Name;

  /**
   * Represents the arguments for the command. It has to be a list, because
   * even the SET command was initially designed to accept multiple
   * assignments.
   *
   * Example:
   *
   * ```
   * SET setting1 = "value1", setting2 = "value2"
   * ```
   */
  args: Arg[];
}

export type ESQLAstSetHeaderCommand = ESQLAstHeaderCommand<
  'set',
  ESQLBinaryExpression<BinaryExpressionAssignmentOperator>
>;

/**
 * Represents a LET named subquery binding: `LET name = ( subquery );`.
 *
 * The single argument is a `name = ( subquery )` assignment, where the left
 * side is an `ESQLIdentifier` and the right side is an `ESQLParens` wrapping
 * the subquery.
 */
export type ESQLAstLetHeaderCommand = ESQLAstHeaderCommand<
  'let',
  ESQLBinaryExpression<BinaryExpressionAssignmentOperator>
>;

export type ESQLIdentifierOrParam = ESQLIdentifier | ESQLParamLiteral;

export interface ESQLCommandOption extends ESQLAstBaseItem {
  type: 'option';
  args: ESQLAstItem[];
}

export interface ESQLAstQueryExpression extends ESQLAstBaseItem<''> {
  type: 'query';
  /** Query prelude instructions (`SET`, `LET`), in source order. */
  header?: ESQLAstHeaderCommand[];
  commands: ESQLAstCommand[];
}

/**
 * We coalesce all function calls and expressions into a single "function"
 * node type. This subtype is used to distinguish between different types
 * of function calls and expressions.
 *
 * - `variadic-call` is a function call with any number of arguments: fn(a, b, c, ...)
 * - `unary-expression` is a unary expression: -a, +a, NOT a, ...
 * - `binary-expression` is a binary expression: a + b, a - b, a * b, ...
 */
export type FunctionSubtype =
  | 'variadic-call' // fn(a, b, c, ...)
  | 'unary-expression' // -a, +a, NOT a, ...
  | 'postfix-unary-expression' // a IS NULL, a IS NOT NULL, ...
  | 'binary-expression'; // a + b, a - b, a * b, ...

export interface ESQLFunction<
  Subtype extends FunctionSubtype = FunctionSubtype,
  Name extends string = string,
> extends ESQLAstBaseItem<Name> {
  type: 'function';

  /**
   * Default is 'variadic-call'.
   */
  subtype?: Subtype;

  /**
   * A node representing the function or operator being called.
   */
  operator?: ESQLIdentifier | ESQLParamLiteral;

  args: ESQLAstItem[];
}

export interface ESQLFunctionCallExpression extends ESQLFunction<'variadic-call'> {
  subtype: 'variadic-call';
  args: ESQLAstItem[];
}

export interface ESQLUnaryExpression<Name extends string = string> extends ESQLFunction<
  'unary-expression',
  Name
> {
  subtype: 'unary-expression';
  args: [ESQLAstItem];
}

export interface ESQLPostfixUnaryExpression<Name extends string = string> extends ESQLFunction<
  'postfix-unary-expression',
  Name
> {
  subtype: 'postfix-unary-expression';
  args: [ESQLAstItem];
}

/**
 * Represents an order expression used in SORT commands.
 *
 * ```
 * ... | SORT field ASC NULLS FIRST
 * ```
 */
export interface ESQLOrderExpression extends ESQLAstBaseItem {
  type: 'order';
  order: '' | 'ASC' | 'DESC';
  nulls: '' | 'NULLS FIRST' | 'NULLS LAST';
  args: [field: ESQLAstItem];
}

export interface ESQLBinaryExpression<
  Name extends BinaryExpressionOperator = BinaryExpressionOperator,
> extends ESQLFunction<'binary-expression', Name> {
  subtype: 'binary-expression';
  args: [ESQLAstItem, ESQLAstItem];
}

export type BinaryExpressionOperator =
  | BinaryExpressionArithmeticOperator
  | BinaryExpressionAssignmentOperator
  | BinaryExpressionComparisonOperator
  | BinaryExpressionRegexOperator
  | BinaryExpressionRenameOperator
  | BinaryExpressionWhereOperator
  | BinaryExpressionMatchOperator
  | BinaryExpressionIn
  | BinaryExpressionLogical;

export type BinaryExpressionArithmeticOperator = '+' | '-' | '*' | '/' | '%';
export type BinaryExpressionAssignmentOperator = '=';
export type BinaryExpressionComparisonOperator = '==' | '=~' | '!=' | '<' | '<=' | '>' | '>=';
export type BinaryExpressionRegexOperator = 'like' | 'not like' | 'rlike' | 'not rlike';
export type BinaryExpressionRenameOperator = 'as';
export type BinaryExpressionWhereOperator = 'where';
export type BinaryExpressionMatchOperator = ':';
export type BinaryExpressionIn = 'in' | 'not in';
export type BinaryExpressionLogical = 'and' | 'or';

export interface ESQLInlineCast<ValueType = ESQLAstItem> extends ESQLAstBaseItem {
  type: 'inlineCast';
  value: ValueType;
  castType: string;
}

/**
 * This node represents something the AST generator
 * didn't recognize in the ANTLR parse tree.
 *
 * It can show up if the AST generator code is out of sync
 * with the ANTLR grammar or if there is some idiosyncrasy
 * or bug in the parse tree.
 *
 * These nodes can be ignored for the purpose of validation
 * and autocomplete, but they may be helpful in detecting bugs.
 */
export interface ESQLUnknownItem extends ESQLAstBaseItem {
  type: 'unknown';
}

export interface ESQLSource extends ESQLAstBaseItem {
  type: 'source';
  sourceType: 'index' | 'policy';

  /**
   * Represents the prefix part of the source identifier. Empty string if not
   * present. Used in index pattern as the cluster identifier or as "mode" in
   * enrich policy.
   *
   * ```
   * FROM [<prefix>:]<index>
   * ```
   */
  prefix?: ESQLStringLiteral | undefined;

  /**
   * Represents the index part of the source identifier. Unescaped and unquoted.
   *
   * ```
   * FROM [<cluster>:]<index>
   * ```
   */
  index?: ESQLStringLiteral | undefined;

  /**
   * Represents the selector (component) part of the source identifier.
   *
   * ```
   * FROM <index>[::<selector>]
   * ```
   */
  selector?: ESQLStringLiteral | undefined;
}

/**
 * Represents any expression wrapped in parentheses.
 *
 * ```
 * FROM ( <query> )
 * ```
 */
export interface ESQLParens extends ESQLAstBaseItem {
  type: 'parens';
  child: ESQLAstExpression;
}

/**
 * Represents a lambda expression, used as a function argument.
 *
 * ```
 * MV_FILTER(arr, v -> v > 1)
 * MV_REDUCE(arr, (acc, v) -> acc + v, 0)
 * ```
 */
export interface ESQLLambda extends ESQLAstBaseItem {
  type: 'lambda';
  params: ESQLIdentifier[];
  body: ESQLAstExpression;

  /**
   * Whether the parameter list was wrapped in parentheses in the source,
   * e.g. `(v) -> v`. Always true for zero or multiple parameters.
   */
  parenthesized?: boolean;
}

export interface ESQLForkParens extends ESQLParens {
  child: ESQLAstQueryExpression;
}

export interface ESQLColumn extends ESQLAstBaseItem {
  type: 'column';

  /**
   * Optional qualifier for the column, e.g. index name or alias.
   *
   * @example
   *
   * ```esql
   * [index].[column]
   * [index].[nested.column.part]
   * ```
   *
   * `index` is the qualifier.
   */
  qualifier?: ESQLIdentifier;

  /**
   * A ES|QL column name can be composed of multiple parts,
   * e.g: part1.part2.`part``3️⃣`.?param. Where parts can be quoted, or not
   * quoted, or even be a parameter.
   *
   * The args list contains the parts of the column name.
   */
  args: Array<ESQLIdentifier | ESQLParam>;

  /**
   * An identifier can be composed of multiple parts, e.g: part1.part2.`part``3️⃣`.
   * This property contains the parsed unquoted parts of the identifier.
   * For example: `['part1', 'part2', 'part`3️⃣']`.
   */
  parts: string[];

  /**
   * @deprecated
   *
   * An identifier can be composed of multiple parts, e.g: part1.part2.`part3️⃣`
   *
   * Each part can be quoted or not quoted independently. A single `quoted`
   * property is not enough to represent the identifier. Use `parts` instead.
   */
  quoted: boolean;
}

/**
 * Represents list-like structures where elements are separated by commas.
 *
 * *Literal lists* use square brackets and can contain only
 * string, number, or boolean literals and all elements must be of the same
 * type:
 *
 * ```
 * [1, 2, 3]
 * ```
 *
 * *Tuple lists* use round brackets and can contain any type of expression.
 * Tuple list are used in the `IN` expression:
 *
 * ```
 * a IN ("abc", "def")
 * ```
 */
export interface ESQLList extends ESQLAstBaseItem {
  type: 'list';

  /**
   * Represents various types of lists in ES|QL language.
   *
   * - `literal` - a literal list using square brackets, e.g. `[1, 2, 3]`
   * - `tuple` - a tuple list using round brackets, e.g. `(a, b, c)`
   * - `bare` - a bare list without any enclosing brackets, e.g. `a, b, c`
   *
   * @default 'literal'
   */
  subtype?: 'literal' | 'tuple' | 'bare';

  values: ESQLAstExpression[];
}

/**
 * Represents a ES|QL "map" object, a list of key-value pairs. Can have different
 * *representation* styles, such as "map" or "listpairs". The representation
 * style affects how the map is pretty-printed.
 */
export interface ESQLMap extends ESQLAstBaseItem {
  type: 'map';
  entries: ESQLMapEntry[];

  /**
   * Specifies how the key-value pairs are represented.
   *
   * @default 'map'
   *
   * `map` example:
   *
   * ```
   * { "key1": "value1", "key2": "value2" }
   * ```
   *
   * `listpairs` example:
   *
   * ```
   * key1 value1 key2 value2
   * ```
   *
   * `assignment` example:
   *
   * ```
   * key1=value1  key2=value2
   * ```
   */
  representation?: 'map' | 'listpairs' | 'assignment';
}

/**
 * Represents a key-value pair in a ES|QL map object.
 */
export interface ESQLMapEntry extends ESQLAstBaseItem {
  type: 'map-entry';
  key: ESQLAstExpression;
  value: ESQLAstExpression;
}

export type ESQLNumericLiteralType = 'double' | 'integer';

export type ESQLLiteral =
  | ESQLDecimalLiteral
  | ESQLIntegerLiteral
  | ESQLBooleanLiteral
  | ESQLNullLiteral
  | ESQLStringLiteral
  | ESQLTimeDurationLiteral
  | ESQLDatePeriodLiteral
  | ESQLParamLiteral<string>;

// Exporting here to prevent TypeScript error TS4058
// Return type of exported function has or is using name 'ESQLNumericLiteral' from external module
// @internal
export interface ESQLNumericLiteral<T extends ESQLNumericLiteralType> extends ESQLAstBaseItem {
  type: 'literal';
  literalType: T;
  value: number;
}
// We cast anything as decimal (e.g. 32.12) as generic decimal numeric type here
// @internal
export type ESQLDecimalLiteral = ESQLNumericLiteral<'double'>;

// @internal
export type ESQLIntegerLiteral = ESQLNumericLiteral<'integer'>;

// @internal
export interface ESQLBooleanLiteral extends ESQLAstBaseItem {
  type: 'literal';
  literalType: 'boolean';
  value: string;
}

// @internal
export interface ESQLNullLiteral extends ESQLAstBaseItem {
  type: 'literal';
  literalType: 'null';
  value: string;
}

// @internal
export interface ESQLStringLiteral extends ESQLAstBaseItem {
  type: 'literal';

  literalType: 'keyword';

  value: string;
  valueUnquoted: string;

  /**
   * Whether the string was parsed as "unqouted" and/or can be pretty-printed
   * unquoted, i.e. in the source text it did not have any quotes (not single ",
   * not triple """) quotes. This happens in FROM command source parsing, the
   * cluster and selector can be unquoted strings:
   *
   * ```
   * FROM <cluster>:index:<selector>
   * ```
   */
  unquoted?: boolean;
}

export interface ESQLBaseTimeSpanLiteral<
  T extends 'time_duration' | 'date_period',
> extends ESQLAstBaseItem {
  type: 'literal';
  literalType: T;
  value: string;
  unit: string;
  quantity: number;
}
export type ESQLDatePeriodLiteral = ESQLBaseTimeSpanLiteral<'date_period'>;
export type ESQLTimeDurationLiteral = ESQLBaseTimeSpanLiteral<'time_duration'>;
export type ESQLTimeSpanLiteral = ESQLDatePeriodLiteral | ESQLTimeDurationLiteral;

// @internal
export interface ESQLParamLiteral<
  ParamType extends string = string,
  ParamKind extends ESQLParamKinds = ESQLParamKinds,
> extends ESQLAstBaseItem {
  type: 'literal';
  literalType: 'param';
  paramKind: ParamKind;
  paramType: ParamType;
  value: string | number;
}

export type ESQLParamKinds = '?' | '??';

/**
 * *Unnamed* parameter is not named, just a question mark "?".
 *
 * @internal
 */
export type ESQLUnnamedParamLiteral<ParamKind extends ESQLParamKinds = ESQLParamKinds> =
  ESQLParamLiteral<'unnamed', ParamKind>;

/**
 * *Named* parameter is a question mark followed by a name "?name".
 *
 * @internal
 */
export interface ESQLNamedParamLiteral<
  ParamKind extends ESQLParamKinds = ESQLParamKinds,
> extends ESQLParamLiteral<'named', ParamKind> {
  value: string;
}

/**
 * *Positional* parameter is a question mark followed by a number "?1".
 *
 * @internal
 */
export interface ESQLPositionalParamLiteral<
  ParamKind extends ESQLParamKinds = ESQLParamKinds,
> extends ESQLParamLiteral<'positional', ParamKind> {
  value: number;
}

export type ESQLParam =
  | ESQLUnnamedParamLiteral
  | ESQLNamedParamLiteral
  | ESQLPositionalParamLiteral;

export interface ESQLIdentifier extends ESQLAstBaseItem {
  type: 'identifier';

  /**
   * When `true`, the identifier is a bare keyword (e.g. `DEFAULT` in
   * `FILLNULL DEFAULT ON x`) and is printed as-is.
   */
  verbatim?: boolean;
}

export interface EditorError {
  startLineNumber: number;
  endLineNumber: number;
  startColumn: number;
  endColumn: number;
  message: string;
  code: string;
  severity: 'error' | 'warning' | number;
}

export interface ESQLAstGenericComment<SubType extends 'single-line' | 'multi-line'> {
  type: 'comment';
  subtype: SubType;
  text: string;
  location?: ESQLLocation;
}

export type ESQLAstCommentSingleLine = ESQLAstGenericComment<'single-line'>;
export type ESQLAstCommentMultiLine = ESQLAstGenericComment<'multi-line'>;
export type ESQLAstComment = ESQLAstCommentSingleLine | ESQLAstCommentMultiLine;
