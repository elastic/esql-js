/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import type { SharedData } from './global_visitor_context';
import type * as ast from '@elastic/esql-types';
import type * as contexts from './contexts';

/**
 * @deprecated Use `ESQLAstQueryExpression` directly.
 */
export type ESQLAstQueryNode = ast.ESQLAstQueryExpression;

/**
 * Represents an "expression" node in the AST.
 */
// export type ESQLAstExpressionNode = ESQLAstItem;
export type ESQLAstExpressionNode = ast.ESQLAstExpression;

/**
 * All possible AST nodes supported by the visitor.
 */
export type VisitorAstNode = ast.ESQLAstQueryExpression | ast.ESQLAstNode;

export type Visitor<Ctx extends contexts.VisitorContext, Input = unknown, Output = unknown> = (
  ctx: Ctx,
  input: Input
) => Output;

/**
 * Retrieves the `Input` of a {@link Visitor} function.
 */
export type VisitorInput<
  Methods extends VisitorMethods,
  Method extends keyof Methods,
> = UndefinedToVoid<Parameters<EnsureFunction<NonNullable<Methods[Method]>>>[1]>;

/**
 * Retrieves the `Output` of a {@link Visitor} function.
 */
export type VisitorOutput<
  Methods extends VisitorMethods,
  Method extends keyof Methods,
> = ReturnType<EnsureFunction<NonNullable<Methods[Method]>>>;

/**
 * Input that satisfies any expression visitor input constraints.
 */
export type ExpressionVisitorInput<Methods extends VisitorMethods> = AnyToVoid<
  VisitorInput<Methods, 'visitExpression'> &
    VisitorInput<Methods, 'visitQuery'> &
    VisitorInput<Methods, 'visitColumnExpression'> &
    VisitorInput<Methods, 'visitSourceExpression'> &
    VisitorInput<Methods, 'visitFunctionCallExpression'> &
    VisitorInput<Methods, 'visitLiteralExpression'> &
    VisitorInput<Methods, 'visitListLiteralExpression'> &
    VisitorInput<Methods, 'visitInlineCastExpression'> &
    VisitorInput<Methods, 'visitOrderExpression'> &
    VisitorInput<Methods, 'visitIdentifierExpression'> &
    VisitorInput<Methods, 'visitMapExpression'> &
    VisitorInput<Methods, 'visitMapEntryExpression'> &
    VisitorInput<Methods, 'visitLambdaExpression'> &
    VisitorInput<Methods, 'visitParensExpression'> &
    VisitorInput<Methods, 'visitPromqlExpression'>
>;

/**
 * Input that satisfies any expression visitor output constraints.
 */
export type ExpressionVisitorOutput<Methods extends VisitorMethods> =
  | VisitorOutput<Methods, 'visitExpression'>
  | VisitorOutput<Methods, 'visitQuery'>
  | VisitorOutput<Methods, 'visitColumnExpression'>
  | VisitorOutput<Methods, 'visitSourceExpression'>
  | VisitorOutput<Methods, 'visitFunctionCallExpression'>
  | VisitorOutput<Methods, 'visitLiteralExpression'>
  | VisitorOutput<Methods, 'visitListLiteralExpression'>
  | VisitorOutput<Methods, 'visitInlineCastExpression'>
  | VisitorOutput<Methods, 'visitOrderExpression'>
  | VisitorOutput<Methods, 'visitIdentifierExpression'>
  | VisitorOutput<Methods, 'visitMapExpression'>
  | VisitorOutput<Methods, 'visitMapEntryExpression'>
  | VisitorOutput<Methods, 'visitLambdaExpression'>
  | VisitorOutput<Methods, 'visitParensExpression'>
  | VisitorOutput<Methods, 'visitPromqlExpression'>;

/**
 * Input that satisfies any command visitor input constraints.
 */
export type CommandVisitorInput<Methods extends VisitorMethods> = AnyToVoid<
  VisitorInput<Methods, 'visitCommand'> &
    VisitorInput<Methods, 'visitFromCommand'> &
    VisitorInput<Methods, 'visitLimitCommand'> &
    VisitorInput<Methods, 'visitExplainCommand'> &
    VisitorInput<Methods, 'visitRowCommand'> &
    VisitorInput<Methods, 'visitTimeseriesCommand'> &
    VisitorInput<Methods, 'visitShowCommand'> &
    VisitorInput<Methods, 'visitMetaCommand'> &
    VisitorInput<Methods, 'visitEvalCommand'> &
    VisitorInput<Methods, 'visitStatsCommand'> &
    VisitorInput<Methods, 'visitInlineStatsCommand'> &
    VisitorInput<Methods, 'visitLookupCommand'> &
    VisitorInput<Methods, 'visitKeepCommand'> &
    VisitorInput<Methods, 'visitSortCommand'> &
    VisitorInput<Methods, 'visitWhereCommand'> &
    VisitorInput<Methods, 'visitDropCommand'> &
    VisitorInput<Methods, 'visitRenameCommand'> &
    VisitorInput<Methods, 'visitDissectCommand'> &
    VisitorInput<Methods, 'visitGrokCommand'> &
    VisitorInput<Methods, 'visitEnrichCommand'> &
    VisitorInput<Methods, 'visitMvExpandCommand'> &
    VisitorInput<Methods, 'visitJoinCommand'> &
    VisitorInput<Methods, 'visitRerankCommand'> &
    VisitorInput<Methods, 'visitChangePointCommand'> &
    VisitorInput<Methods, 'visitUriPartsCommand'> &
    VisitorInput<Methods, 'visitTsInfoCommand'> &
    VisitorInput<Methods, 'visitMetricsInfoCommand'> &
    VisitorInput<Methods, 'visitDedupCommand'> &
    VisitorInput<Methods, 'visitDescribeCommand'> &
    VisitorInput<Methods, 'visitUserAgentCommand'> &
    VisitorInput<Methods, 'visitIpLocationCommand'> &
    VisitorInput<Methods, 'visitRegisteredDomainCommand'> &
    VisitorInput<Methods, 'visitHighlightCommand'> &
    VisitorInput<Methods, 'visitDenseVectorCommand'> &
    VisitorInput<Methods, 'visitFillNullCommand'> &
    VisitorInput<Methods, 'visitTsCollapseCommand'> &
    VisitorInput<Methods, 'visitIntoCommand'> &
    VisitorInput<Methods, 'visitEqlCommand'> &
    VisitorInput<Methods, 'visitExternalCommand'> // agent-marker: append new VisitorInput entries here
>;

/**
 * Input that satisfies any command visitor output constraints.
 */
export type CommandVisitorOutput<Methods extends VisitorMethods> =
  | VisitorOutput<Methods, 'visitCommand'>
  | VisitorOutput<Methods, 'visitFromCommand'>
  | VisitorOutput<Methods, 'visitLimitCommand'>
  | VisitorOutput<Methods, 'visitExplainCommand'>
  | VisitorOutput<Methods, 'visitRowCommand'>
  | VisitorOutput<Methods, 'visitTimeseriesCommand'>
  | VisitorOutput<Methods, 'visitShowCommand'>
  | VisitorOutput<Methods, 'visitMetaCommand'>
  | VisitorOutput<Methods, 'visitEvalCommand'>
  | VisitorOutput<Methods, 'visitStatsCommand'>
  | VisitorOutput<Methods, 'visitInlineStatsCommand'>
  | VisitorOutput<Methods, 'visitLookupCommand'>
  | VisitorOutput<Methods, 'visitKeepCommand'>
  | VisitorOutput<Methods, 'visitSortCommand'>
  | VisitorOutput<Methods, 'visitWhereCommand'>
  | VisitorOutput<Methods, 'visitDropCommand'>
  | VisitorOutput<Methods, 'visitRenameCommand'>
  | VisitorOutput<Methods, 'visitDissectCommand'>
  | VisitorOutput<Methods, 'visitGrokCommand'>
  | VisitorOutput<Methods, 'visitEnrichCommand'>
  | VisitorOutput<Methods, 'visitMvExpandCommand'>
  | VisitorOutput<Methods, 'visitJoinCommand'>
  | VisitorOutput<Methods, 'visitRerankCommand'>
  | VisitorOutput<Methods, 'visitChangePointCommand'>
  | VisitorOutput<Methods, 'visitCompletionCommand'>
  | VisitorOutput<Methods, 'visitUriPartsCommand'>
  | VisitorOutput<Methods, 'visitTsInfoCommand'>
  | VisitorOutput<Methods, 'visitMetricsInfoCommand'>
  | VisitorOutput<Methods, 'visitDedupCommand'>
  | VisitorOutput<Methods, 'visitDescribeCommand'>
  | VisitorOutput<Methods, 'visitUserAgentCommand'>
  | VisitorOutput<Methods, 'visitIpLocationCommand'>
  | VisitorOutput<Methods, 'visitRegisteredDomainCommand'>
  | VisitorOutput<Methods, 'visitHighlightCommand'>
  | VisitorOutput<Methods, 'visitDenseVectorCommand'>
  | VisitorOutput<Methods, 'visitFillNullCommand'>
  | VisitorOutput<Methods, 'visitTsCollapseCommand'>
  | VisitorOutput<Methods, 'visitIntoCommand'>
  | VisitorOutput<Methods, 'visitEqlCommand'>
  | VisitorOutput<Methods, 'visitExternalCommand'>; // agent-marker: append new VisitorOutput entries here

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface VisitorMethods<
  Visitors extends VisitorMethods = any,
  Data extends SharedData = SharedData,
> {
  visitQuery?: Visitor<contexts.QueryVisitorContext<Visitors, Data>, any, any>;
  visitCommand?: Visitor<contexts.CommandVisitorContext<Visitors, Data>, any, any>;
  visitHeaderCommand?: Visitor<contexts.HeaderCommandVisitorContext<Visitors, Data>, any, any>;
  visitFromCommand?: Visitor<contexts.FromCommandVisitorContext<Visitors, Data>, any, any>;
  visitLimitCommand?: Visitor<contexts.LimitCommandVisitorContext<Visitors, Data>, any, any>;
  visitExplainCommand?: Visitor<contexts.ExplainCommandVisitorContext<Visitors, Data>, any, any>;
  visitRowCommand?: Visitor<contexts.RowCommandVisitorContext<Visitors, Data>, any, any>;
  visitTimeseriesCommand?: Visitor<
    contexts.TimeseriesCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitShowCommand?: Visitor<contexts.ShowCommandVisitorContext<Visitors, Data>, any, any>;
  visitMetaCommand?: Visitor<contexts.MetaCommandVisitorContext<Visitors, Data>, any, any>;
  visitEvalCommand?: Visitor<contexts.EvalCommandVisitorContext<Visitors, Data>, any, any>;
  visitStatsCommand?: Visitor<contexts.StatsCommandVisitorContext<Visitors, Data>, any, any>;
  visitInlineStatsCommand?: Visitor<
    contexts.InlineStatsCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitLookupCommand?: Visitor<contexts.LookupCommandVisitorContext<Visitors, Data>, any, any>;
  visitKeepCommand?: Visitor<contexts.KeepCommandVisitorContext<Visitors, Data>, any, any>;
  visitSortCommand?: Visitor<contexts.SortCommandVisitorContext<Visitors, Data>, any, any>;
  visitWhereCommand?: Visitor<contexts.WhereCommandVisitorContext<Visitors, Data>, any, any>;
  visitDropCommand?: Visitor<contexts.DropCommandVisitorContext<Visitors, Data>, any, any>;
  visitRenameCommand?: Visitor<contexts.RenameCommandVisitorContext<Visitors, Data>, any, any>;
  visitDissectCommand?: Visitor<contexts.DissectCommandVisitorContext<Visitors, Data>, any, any>;
  visitGrokCommand?: Visitor<contexts.GrokCommandVisitorContext<Visitors, Data>, any, any>;
  visitEnrichCommand?: Visitor<contexts.EnrichCommandVisitorContext<Visitors, Data>, any, any>;
  visitMvExpandCommand?: Visitor<contexts.MvExpandCommandVisitorContext<Visitors, Data>, any, any>;
  visitJoinCommand?: Visitor<contexts.JoinCommandVisitorContext<Visitors, Data>, any, any>;
  visitRerankCommand?: Visitor<contexts.RerankCommandVisitorContext<Visitors, Data>, any, any>;
  visitChangePointCommand?: Visitor<
    contexts.ChangePointCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitForkCommand?: Visitor<contexts.ForkCommandVisitorContext<Visitors, Data>, any, any>;
  visitCompletionCommand?: Visitor<
    contexts.CompletionCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitRegisteredDomainCommand?: Visitor<
    contexts.RegisteredDomainCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitSampleCommand?: Visitor<contexts.SampleCommandVisitorContext<Visitors, Data>, any, any>;
  visitCommandOption?: Visitor<contexts.CommandOptionVisitorContext<Visitors, Data>, any, any>;
  visitFuseCommand?: Visitor<contexts.FuseCommandVisitorContext<Visitors, Data>, any, any>;
  visitMmrCommand?: Visitor<contexts.MmrCommandVisitorContext<Visitors, Data>, any, any>;
  visitUriPartsCommand?: Visitor<contexts.UriPartsCommandVisitorContext<Visitors, Data>, any, any>;
  visitTsInfoCommand?: Visitor<contexts.TsInfoCommandVisitorContext<Visitors, Data>, any, any>;
  visitMetricsInfoCommand?: Visitor<
    contexts.MetricsInfoCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitDedupCommand?: Visitor<contexts.DedupCommandVisitorContext<Visitors, Data>, any, any>;
  visitDescribeCommand?(
    ctx: contexts.DescribeCommandVisitorContext<Visitors, Data>,
    input: unknown
  ): unknown;
  visitTsCollapseCommand?: Visitor<
    contexts.TsCollapseCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitUserAgentCommand?: Visitor<
    contexts.UserAgentCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitIpLocationCommand?: Visitor<
    contexts.IpLocationCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitHighlightCommand?: Visitor<
    contexts.HighlightCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitFillNullCommand?: Visitor<contexts.FillNullCommandVisitorContext<Visitors, Data>, any, any>;
  visitDenseVectorCommand?: Visitor<
    contexts.DenseVectorCommandVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitIntoCommand?: Visitor<contexts.IntoCommandVisitorContext<Visitors, Data>, any, any>;
  visitEqlCommand?: Visitor<contexts.EqlCommandVisitorContext<Visitors, Data>, any, any>;
  visitExternalCommand?: Visitor<contexts.ExternalCommandVisitorContext<Visitors, Data>, any, any>;
  visitExpression?: Visitor<contexts.ExpressionVisitorContext<Visitors, Data>, any, any>;
  visitSourceExpression?: Visitor<
    contexts.SourceExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitColumnExpression?: Visitor<
    contexts.ColumnExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitFunctionCallExpression?: Visitor<
    contexts.FunctionCallExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitLiteralExpression?: Visitor<
    contexts.LiteralExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitListLiteralExpression?: Visitor<
    contexts.ListLiteralExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitInlineCastExpression?: Visitor<
    contexts.InlineCastExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitOrderExpression?: Visitor<contexts.OrderExpressionVisitorContext<Visitors, Data>, any, any>;
  visitIdentifierExpression?: Visitor<
    contexts.IdentifierExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitMapExpression?: Visitor<contexts.MapExpressionVisitorContext<Visitors, Data>, any, any>;
  visitMapEntryExpression?: Visitor<
    contexts.MapEntryExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitLambdaExpression?: Visitor<
    contexts.LambdaExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitParensExpression?: Visitor<
    contexts.ParensExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
  visitPromqlExpression?: Visitor<
    contexts.PromqlExpressionVisitorContext<Visitors, Data>,
    any,
    any
  >;
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * Maps any AST node to the corresponding visitor context.
 */
export type AstNodeToVisitorName<Node extends VisitorAstNode> = Node extends ESQLAstQueryNode
  ? 'visitQuery'
  : Node extends ast.ESQLAstHeaderCommand
    ? 'visitHeaderCommand'
    : Node extends ast.ESQLCommand
      ? 'visitCommand'
      : Node extends ast.ESQLCommandOption
        ? 'visitCommandOption'
        : Node extends ast.ESQLSource
          ? 'visitSourceExpression'
          : Node extends ast.ESQLColumn
            ? 'visitColumnExpression'
            : Node extends ast.ESQLFunction
              ? 'visitFunctionCallExpression'
              : Node extends ast.ESQLLiteral
                ? 'visitLiteralExpression'
                : Node extends ast.ESQLList
                  ? 'visitListLiteralExpression'
                  : Node extends ast.ESQLInlineCast
                    ? 'visitInlineCastExpression'
                    : Node extends ast.ESQLIdentifier
                      ? 'visitIdentifierExpression'
                      : Node extends ast.ESQLMap
                        ? 'visitMapExpression'
                        : Node extends ast.ESQLMapEntry
                          ? 'visitMapEntryExpression'
                          : Node extends ast.ESQLLambda
                            ? 'visitLambdaExpression'
                            : Node extends ast.ESQLParens
                              ? 'visitParensExpression'
                              : Node extends ast.ESQLAstPromqlQuery
                                ? 'visitPromqlExpression'
                                : never;

/**
 * Asserts that a type is a function.
 */
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
export type EnsureFunction<T> = T extends (...args: any[]) => any ? T : never;

/**
 * Converts `undefined` to `void`. This allows to make optional a function
 * parameter or the return value.
 */
export type UndefinedToVoid<T> = T extends undefined ? void : T;

/** Returns `Y` if `T` is `any`, or `N` otherwise. */
export type IfAny<T, Y, N> = 0 extends 1 & T ? Y : N;

/** Converts `any` type to `void`. */
export type AnyToVoid<T> = IfAny<T, void, T>;
