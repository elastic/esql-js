/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import * as contexts from './contexts';
import type {
  ESQLAstChangePointCommand,
  ESQLAstCommand,
  ESQLAstCompletionCommand,
  ESQLAstHeaderCommand,
  ESQLAstJoinCommand,
  ESQLAstMetricsInfoCommand,
  ESQLAstQueryExpression,
  ESQLAstUserAgentCommand,
  ESQLAstIpLocationCommand,
  ESQLAstRegisteredDomainCommand,
  ESQLAstHighlightCommand,
  ESQLAstDenseVectorCommand,
  ESQLAstFillNullCommand,
  ESQLAstIntoCommand,
  ESQLAstEqlCommand,
  ESQLAstExternalCommand,
  ESQLAstRerankCommand,
  ESQLAstTsInfoCommand,
  ESQLAstUriPartsCommand,
  ESQLColumn,
  ESQLCommand,
  ESQLFunction,
  ESQLIdentifier,
  ESQLInlineCast,
  ESQLList,
  ESQLLiteral,
  ESQLMap,
  ESQLLambda,
  ESQLMapEntry,
  ESQLOrderExpression,
  ESQLParens,
  ESQLSource,
  PromQLAstQueryExpression,
} from '@elastic/esql-types';
import type * as types from './types';

export type SharedData = Record<string, unknown>;

/**
 * Global shared visitor context available to all visitors when visiting the AST.
 * It contains the shared data, which can be accessed and modified by all visitors.
 */
export class GlobalVisitorContext<
  Methods extends types.VisitorMethods = types.VisitorMethods,
  Data extends SharedData = SharedData,
> {
  constructor(
    /**
     * Visitor methods, used internally by the visitor to traverse the AST.
     * @protected
     */
    public readonly methods: Methods,

    /**
     * Shared data, which can be accessed and modified by all visitors.
     */
    public data: Data
  ) {}

  public assertMethodExists<K extends keyof types.VisitorMethods>(name: K | K[]) {
    if (!Array.isArray(name)) {
      name = [name];
    }

    for (const n of name) {
      if (this.methods[n]) return;
    }

    throw new Error(`${name}() method is not defined`);
  }

  private visitWithSpecificContext<
    Method extends keyof types.VisitorMethods,
    Context extends contexts.VisitorContext,
  >(
    method: Method,
    context: Context,
    input: types.VisitorInput<Methods, Method>
  ): types.VisitorOutput<Methods, Method> {
    this.assertMethodExists(method);
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    return this.methods[method]!(context as any, input);
  }

  // #region Command visiting ----------------------------------------------------------

  public visitCommandGeneric(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitCommand'>
  ): types.VisitorOutput<Methods, 'visitCommand'> {
    this.assertMethodExists('visitCommand');

    const context = new contexts.CommandVisitorContext(this, node, parent);
    const output = this.methods.visitCommand!(context, input);

    return output;
  }

  public visitCommand(
    parent: contexts.VisitorContext | null,
    commandNode: ESQLAstCommand,
    input: types.CommandVisitorInput<Methods>
  ): types.CommandVisitorOutput<Methods> {
    switch (commandNode.name) {
      case 'from': {
        if (!this.methods.visitFromCommand) break;
        return this.visitFromCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitFromCommand'>
        );
      }
      case 'limit': {
        if (!this.methods.visitLimitCommand) break;
        return this.visitLimitCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitLimitCommand'>
        );
      }
      case 'explain': {
        if (!this.methods.visitExplainCommand) break;
        return this.visitExplainCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitExplainCommand'>
        );
      }
      case 'row': {
        if (!this.methods.visitRowCommand) break;
        return this.visitRowCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitRowCommand'>
        );
      }
      case 'ts': {
        if (!this.methods.visitTimeseriesCommand) break;
        return this.visitTimeseriesCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitTimeseriesCommand'>
        );
      }
      case 'show': {
        if (!this.methods.visitShowCommand) break;
        return this.visitShowCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitShowCommand'>
        );
      }
      case 'meta': {
        if (!this.methods.visitMetaCommand) break;
        return this.visitMetaCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitMetaCommand'>
        );
      }
      case 'eval': {
        if (!this.methods.visitEvalCommand) break;
        return this.visitEvalCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitEvalCommand'>
        );
      }
      case 'stats': {
        if (!this.methods.visitStatsCommand) break;
        return this.visitStatsCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitStatsCommand'>
        );
      }
      case 'inline stats': {
        if (!this.methods.visitInlineStatsCommand) break;
        return this.visitInlineStatsCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitInlineStatsCommand'>
        );
      }
      case 'lookup': {
        if (!this.methods.visitLookupCommand) break;
        return this.visitLookupCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitLookupCommand'>
        );
      }
      case 'keep': {
        if (!this.methods.visitKeepCommand) break;
        return this.visitKeepCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitKeepCommand'>
        );
      }
      case 'sort': {
        if (!this.methods.visitSortCommand) break;
        return this.visitSortCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitSortCommand'>
        );
      }
      case 'where': {
        if (!this.methods.visitWhereCommand) break;
        return this.visitWhereCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitWhereCommand'>
        );
      }
      case 'drop': {
        if (!this.methods.visitDropCommand) break;
        return this.visitDropCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitDropCommand'>
        );
      }
      case 'rename': {
        if (!this.methods.visitRenameCommand) break;
        return this.visitRenameCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitRenameCommand'>
        );
      }
      case 'dissect': {
        if (!this.methods.visitDissectCommand) break;
        return this.visitDissectCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitDissectCommand'>
        );
      }
      case 'grok': {
        if (!this.methods.visitGrokCommand) break;
        return this.visitGrokCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitGrokCommand'>
        );
      }
      case 'enrich': {
        if (!this.methods.visitEnrichCommand) break;
        return this.visitEnrichCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitEnrichCommand'>
        );
      }
      case 'mv_expand': {
        if (!this.methods.visitMvExpandCommand) break;
        return this.visitMvExpandCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitMvExpandCommand'>
        );
      }
      case 'join': {
        if (!this.methods.visitJoinCommand) break;
        return this.visitJoinCommand(
          parent,
          commandNode as ESQLAstJoinCommand,
          input as types.VisitorInput<Methods, 'visitJoinCommand'>
        );
      }
      case 'rerank': {
        if (!this.methods.visitRerankCommand) break;
        return this.visitRerankCommand(
          parent,
          commandNode as ESQLAstRerankCommand,
          input as types.VisitorInput<Methods, 'visitRerankCommand'>
        );
      }
      case 'change_point': {
        if (!this.methods.visitChangePointCommand) break;
        return this.visitChangePointCommand(
          parent,
          commandNode as ESQLAstChangePointCommand,
          input as types.VisitorInput<Methods, 'visitChangePointCommand'>
        );
      }
      case 'fork': {
        if (!this.methods.visitForkCommand) break;
        return this.visitForkCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitForkCommand'>
        );
      }
      case 'completion': {
        if (!this.methods.visitCompletionCommand) break;
        return this.visitCompletionCommand(
          parent,
          commandNode as ESQLAstCompletionCommand,
          input as types.VisitorInput<Methods, 'visitCompletionCommand'>
        );
      }
      case 'registered_domain': {
        if (!this.methods.visitRegisteredDomainCommand) break;
        return this.visitRegisteredDomainCommand(
          parent,
          commandNode as ESQLAstRegisteredDomainCommand,
          input as types.VisitorInput<Methods, 'visitRegisteredDomainCommand'>
        );
      }
      case 'sample': {
        if (!this.methods.visitSampleCommand) break;
        return this.visitSampleCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitSampleCommand'>
        );
      }
      case 'fuse': {
        if (!this.methods.visitFuseCommand) break;
        return this.visitFuseCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitFuseCommand'>
        );
      }
      case 'mmr': {
        if (!this.methods.visitMmrCommand) break;
        return this.visitMmrCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitMmrCommand'>
        );
      }
      case 'uri_parts': {
        if (!this.methods.visitUriPartsCommand) break;
        return this.visitUriPartsCommand(
          parent,
          commandNode as ESQLAstUriPartsCommand,
          input as types.VisitorInput<Methods, 'visitUriPartsCommand'>
        );
      }
      case 'ts_info': {
        if (!this.methods.visitTsInfoCommand) break;
        return this.visitTsInfoCommand(
          parent,
          commandNode as ESQLAstTsInfoCommand,
          input as types.VisitorInput<Methods, 'visitTsInfoCommand'>
        );
      }
      case 'metrics_info': {
        if (!this.methods.visitMetricsInfoCommand) break;
        return this.visitMetricsInfoCommand(
          parent,
          commandNode as ESQLAstMetricsInfoCommand,
          input as types.VisitorInput<Methods, 'visitMetricsInfoCommand'>
        );
      }
      case 'user_agent': {
        if (!this.methods.visitUserAgentCommand) break;
        return this.visitUserAgentCommand(
          parent,
          commandNode as ESQLAstUserAgentCommand,
          input as types.VisitorInput<Methods, 'visitUserAgentCommand'>
        );
      }
      case 'ip_location': {
        if (!this.methods.visitIpLocationCommand) break;
        return this.visitIpLocationCommand(
          parent,
          commandNode as ESQLAstIpLocationCommand,
          input as types.VisitorInput<Methods, 'visitIpLocationCommand'>
        );
      }
      case 'highlight': {
        if (!this.methods.visitHighlightCommand) break;
        return this.visitHighlightCommand(
          parent,
          commandNode as ESQLAstHighlightCommand,
          input as types.VisitorInput<Methods, 'visitHighlightCommand'>
        );
      }
      case 'dedup': {
        if (!this.methods.visitDedupCommand) break;
        return this.visitDedupCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitDedupCommand'>
        );
      }
      case 'describe': {
        if (!this.methods.visitDescribeCommand) break;
        return this.visitDescribeCommand(
          parent,
          commandNode as ESQLCommand<'describe'>,
          input as types.VisitorInput<Methods, 'visitDescribeCommand'>
        );
      }
      case 'fillnull': {
        if (!this.methods.visitFillNullCommand) break;
        return this.visitFillNullCommand(
          parent,
          commandNode as ESQLAstFillNullCommand,
          input as types.VisitorInput<Methods, 'visitFillNullCommand'>
        );
      }
      case 'eql': {
        if (!this.methods.visitEqlCommand) break;
        return this.visitEqlCommand(
          parent,
          commandNode as ESQLAstEqlCommand,
          input as types.VisitorInput<Methods, 'visitEqlCommand'>
        );
      }
      case 'into': {
        if (!this.methods.visitIntoCommand) break;
        return this.visitIntoCommand(
          parent,
          commandNode as ESQLAstIntoCommand,
          input as types.VisitorInput<Methods, 'visitIntoCommand'>
        );
      }
      case 'ts_collapse': {
        if (!this.methods.visitTsCollapseCommand) break;
        return this.visitTsCollapseCommand(
          parent,
          commandNode,
          input as types.VisitorInput<Methods, 'visitTsCollapseCommand'>
        );
      }
      case 'dense_vector': {
        if (!this.methods.visitDenseVectorCommand) break;
        return this.visitDenseVectorCommand(
          parent,
          commandNode as ESQLAstDenseVectorCommand,
          input as types.VisitorInput<Methods, 'visitDenseVectorCommand'>
        );
      }
      case 'external': {
        if (!this.methods.visitExternalCommand) break;
        return this.visitExternalCommand(
          parent,
          commandNode as ESQLAstExternalCommand,
          input as types.VisitorInput<Methods, 'visitExternalCommand'>
        );
      }
    }
    return this.visitCommandGeneric(
      parent,
      commandNode,
      input as types.VisitorInput<Methods, 'visitCommand'>
    );
  }

  public visitHeaderCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstHeaderCommand,
    input: types.VisitorInput<Methods, 'visitHeaderCommand'>
  ): types.VisitorOutput<Methods, 'visitHeaderCommand'> {
    this.assertMethodExists('visitHeaderCommand');

    const context = new contexts.HeaderCommandVisitorContext(this, node, parent);
    const output = this.methods.visitHeaderCommand!(context, input);

    return output;
  }

  public visitFromCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitFromCommand'>
  ): types.VisitorOutput<Methods, 'visitFromCommand'> {
    const context = new contexts.FromCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitFromCommand', context, input);
  }

  public visitLimitCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitLimitCommand'>
  ): types.VisitorOutput<Methods, 'visitLimitCommand'> {
    const context = new contexts.LimitCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitLimitCommand', context, input);
  }

  public visitExplainCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitExplainCommand'>
  ): types.VisitorOutput<Methods, 'visitExplainCommand'> {
    const context = new contexts.ExplainCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitExplainCommand', context, input);
  }

  public visitRowCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitRowCommand'>
  ): types.VisitorOutput<Methods, 'visitRowCommand'> {
    const context = new contexts.RowCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitRowCommand', context, input);
  }

  public visitTimeseriesCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitTimeseriesCommand'>
  ): types.VisitorOutput<Methods, 'visitTimeseriesCommand'> {
    const context = new contexts.TimeseriesCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitTimeseriesCommand', context, input);
  }

  public visitShowCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitShowCommand'>
  ): types.VisitorOutput<Methods, 'visitShowCommand'> {
    const context = new contexts.ShowCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitShowCommand', context, input);
  }

  public visitMetaCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitMetaCommand'>
  ): types.VisitorOutput<Methods, 'visitMetaCommand'> {
    const context = new contexts.MetaCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitMetaCommand', context, input);
  }

  public visitEvalCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitEvalCommand'>
  ): types.VisitorOutput<Methods, 'visitEvalCommand'> {
    const context = new contexts.EvalCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitEvalCommand', context, input);
  }

  public visitStatsCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitStatsCommand'>
  ): types.VisitorOutput<Methods, 'visitStatsCommand'> {
    const context = new contexts.StatsCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitStatsCommand', context, input);
  }

  public visitInlineStatsCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitInlineStatsCommand'>
  ): types.VisitorOutput<Methods, 'visitInlineStatsCommand'> {
    const context = new contexts.InlineStatsCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitInlineStatsCommand', context, input);
  }

  public visitLookupCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitLookupCommand'>
  ): types.VisitorOutput<Methods, 'visitLookupCommand'> {
    const context = new contexts.LookupCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitLookupCommand', context, input);
  }

  public visitKeepCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitKeepCommand'>
  ): types.VisitorOutput<Methods, 'visitKeepCommand'> {
    const context = new contexts.KeepCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitKeepCommand', context, input);
  }

  public visitSortCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitSortCommand'>
  ): types.VisitorOutput<Methods, 'visitSortCommand'> {
    const context = new contexts.SortCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitSortCommand', context, input);
  }

  public visitWhereCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitWhereCommand'>
  ): types.VisitorOutput<Methods, 'visitWhereCommand'> {
    const context = new contexts.WhereCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitWhereCommand', context, input);
  }

  public visitDropCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitDropCommand'>
  ): types.VisitorOutput<Methods, 'visitDropCommand'> {
    const context = new contexts.DropCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitDropCommand', context, input);
  }

  public visitRenameCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitRenameCommand'>
  ): types.VisitorOutput<Methods, 'visitRenameCommand'> {
    const context = new contexts.RenameCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitRenameCommand', context, input);
  }

  public visitDissectCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitDissectCommand'>
  ): types.VisitorOutput<Methods, 'visitDissectCommand'> {
    const context = new contexts.DissectCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitDissectCommand', context, input);
  }

  public visitGrokCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitGrokCommand'>
  ): types.VisitorOutput<Methods, 'visitGrokCommand'> {
    const context = new contexts.GrokCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitGrokCommand', context, input);
  }

  public visitEnrichCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitEnrichCommand'>
  ): types.VisitorOutput<Methods, 'visitEnrichCommand'> {
    const context = new contexts.EnrichCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitEnrichCommand', context, input);
  }

  public visitMvExpandCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitMvExpandCommand'>
  ): types.VisitorOutput<Methods, 'visitMvExpandCommand'> {
    const context = new contexts.MvExpandCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitMvExpandCommand', context, input);
  }

  public visitJoinCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstJoinCommand,
    input: types.VisitorInput<Methods, 'visitJoinCommand'>
  ): types.VisitorOutput<Methods, 'visitJoinCommand'> {
    const context = new contexts.JoinCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitJoinCommand', context, input);
  }

  public visitRerankCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstRerankCommand,
    input: types.VisitorInput<Methods, 'visitRerankCommand'>
  ): types.VisitorOutput<Methods, 'visitRerankCommand'> {
    const context = new contexts.RerankCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitRerankCommand', context, input);
  }

  public visitChangePointCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstChangePointCommand,
    input: types.VisitorInput<Methods, 'visitChangePointCommand'>
  ): types.VisitorOutput<Methods, 'visitChangePointCommand'> {
    const context = new contexts.ChangePointCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitChangePointCommand', context, input);
  }

  public visitForkCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitForkCommand'>
  ): types.VisitorOutput<Methods, 'visitForkCommand'> {
    const context = new contexts.ForkCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitForkCommand', context, input);
  }

  public visitCompletionCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCompletionCommand,
    input: types.VisitorInput<Methods, 'visitCompletionCommand'>
  ): types.VisitorOutput<Methods, 'visitCompletionCommand'> {
    const context = new contexts.CompletionCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitCompletionCommand', context, input);
  }

  public visitRegisteredDomainCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstRegisteredDomainCommand,
    input: types.VisitorInput<Methods, 'visitRegisteredDomainCommand'>
  ): types.VisitorOutput<Methods, 'visitRegisteredDomainCommand'> {
    const context = new contexts.RegisteredDomainCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitRegisteredDomainCommand', context, input);
  }

  public visitSampleCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitSampleCommand'>
  ): types.VisitorOutput<Methods, 'visitSampleCommand'> {
    const context = new contexts.ForkCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitSampleCommand', context, input);
  }

  public visitFuseCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitFuseCommand'>
  ): types.VisitorOutput<Methods, 'visitFuseCommand'> {
    const context = new contexts.FuseCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitFuseCommand', context, input);
  }

  public visitMmrCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitMmrCommand'>
  ): types.VisitorOutput<Methods, 'visitMmrCommand'> {
    const context = new contexts.MmrCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitMmrCommand', context, input);
  }

  public visitUriPartsCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstUriPartsCommand,
    input: types.VisitorInput<Methods, 'visitUriPartsCommand'>
  ): types.VisitorOutput<Methods, 'visitUriPartsCommand'> {
    const context = new contexts.UriPartsCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitUriPartsCommand', context, input);
  }

  public visitTsInfoCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstTsInfoCommand,
    input: types.VisitorInput<Methods, 'visitTsInfoCommand'>
  ): types.VisitorOutput<Methods, 'visitTsInfoCommand'> {
    const context = new contexts.TsInfoCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitTsInfoCommand', context, input);
  }

  public visitMetricsInfoCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstMetricsInfoCommand,
    input: types.VisitorInput<Methods, 'visitMetricsInfoCommand'>
  ): types.VisitorOutput<Methods, 'visitMetricsInfoCommand'> {
    const context = new contexts.MetricsInfoCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitMetricsInfoCommand', context, input);
  }

  public visitUserAgentCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstUserAgentCommand,
    input: types.VisitorInput<Methods, 'visitUserAgentCommand'>
  ): types.VisitorOutput<Methods, 'visitUserAgentCommand'> {
    const context = new contexts.UserAgentCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitUserAgentCommand', context, input);
  }

  public visitIpLocationCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstIpLocationCommand,
    input: types.VisitorInput<Methods, 'visitIpLocationCommand'>
  ): types.VisitorOutput<Methods, 'visitIpLocationCommand'> {
    const context = new contexts.IpLocationCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitIpLocationCommand', context, input);
  }

  public visitHighlightCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstHighlightCommand,
    input: types.VisitorInput<Methods, 'visitHighlightCommand'>
  ): types.VisitorOutput<Methods, 'visitHighlightCommand'> {
    const context = new contexts.HighlightCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitHighlightCommand', context, input);
  }

  public visitDedupCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitDedupCommand'>
  ): types.VisitorOutput<Methods, 'visitDedupCommand'> {
    const context = new contexts.DedupCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitDedupCommand', context, input);
  }

  public visitDescribeCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLCommand<'describe'>,
    input: types.VisitorInput<Methods, 'visitDescribeCommand'>
  ): types.VisitorOutput<Methods, 'visitDescribeCommand'> {
    const context = new contexts.DescribeCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitDescribeCommand', context, input);
  }

  public visitFillNullCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstFillNullCommand,
    input: types.VisitorInput<Methods, 'visitFillNullCommand'>
  ): types.VisitorOutput<Methods, 'visitFillNullCommand'> {
    const context = new contexts.FillNullCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitFillNullCommand', context, input);
  }

  public visitTsCollapseCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstCommand,
    input: types.VisitorInput<Methods, 'visitTsCollapseCommand'>
  ): types.VisitorOutput<Methods, 'visitTsCollapseCommand'> {
    const context = new contexts.TsCollapseCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitTsCollapseCommand', context, input);
  }

  public visitDenseVectorCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstDenseVectorCommand,
    input: types.VisitorInput<Methods, 'visitDenseVectorCommand'>
  ): types.VisitorOutput<Methods, 'visitDenseVectorCommand'> {
    const context = new contexts.DenseVectorCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitDenseVectorCommand', context, input);
  }

  public visitIntoCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstIntoCommand,
    input: types.VisitorInput<Methods, 'visitIntoCommand'>
  ): types.VisitorOutput<Methods, 'visitIntoCommand'> {
    const context = new contexts.IntoCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitIntoCommand', context, input);
  }

  public visitEqlCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstEqlCommand,
    input: types.VisitorInput<Methods, 'visitEqlCommand'>
  ): types.VisitorOutput<Methods, 'visitEqlCommand'> {
    const context = new contexts.EqlCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitEqlCommand', context, input);
  }

  public visitExternalCommand(
    parent: contexts.VisitorContext | null,
    node: ESQLAstExternalCommand,
    input: types.VisitorInput<Methods, 'visitExternalCommand'>
  ): types.VisitorOutput<Methods, 'visitExternalCommand'> {
    const context = new contexts.ExternalCommandVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitExternalCommand', context, input);
  }

  // #endregion

  // #region Expression visiting -------------------------------------------------------

  public visitExpressionGeneric(
    parent: contexts.VisitorContext | null,
    node: types.ESQLAstExpressionNode,
    input: types.VisitorInput<Methods, 'visitExpression'>
  ): types.VisitorOutput<Methods, 'visitExpression'> {
    this.assertMethodExists('visitExpression');

    const context = new contexts.ExpressionVisitorContext(this, node, parent);
    const output = this.methods.visitExpression!(context, input);

    return output;
  }

  public visitExpression(
    parent: contexts.VisitorContext | null,
    expressionNode: types.ESQLAstExpressionNode,
    input: types.ExpressionVisitorInput<Methods>
  ): types.ExpressionVisitorOutput<Methods> {
    if (Array.isArray(expressionNode)) {
      throw new Error('should not happen');
    }

    switch (expressionNode.type) {
      case 'column': {
        if (!this.methods.visitColumnExpression) break;
        return this.visitColumnExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitColumnExpression'>
        );
      }
      case 'source': {
        if (!this.methods.visitSourceExpression) break;
        return this.visitSourceExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitSourceExpression'>
        );
      }
      case 'function': {
        if (!this.methods.visitFunctionCallExpression) break;
        return this.visitFunctionCallExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitFunctionCallExpression'>
        );
      }
      case 'literal': {
        if (!this.methods.visitLiteralExpression) break;
        return this.visitLiteralExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitLiteralExpression'>
        );
      }
      case 'list': {
        if (!this.methods.visitListLiteralExpression) break;
        return this.visitListLiteralExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitListLiteralExpression'>
        );
      }
      case 'inlineCast': {
        if (!this.methods.visitInlineCastExpression) break;
        return this.visitInlineCastExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitInlineCastExpression'>
        );
      }
      case 'order': {
        if (!this.methods.visitOrderExpression) break;
        return this.visitOrderExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitOrderExpression'>
        );
      }
      case 'identifier': {
        if (!this.methods.visitIdentifierExpression) break;
        return this.visitIdentifierExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitIdentifierExpression'>
        );
      }
      case 'map': {
        if (!this.methods.visitMapExpression) break;
        return this.visitMapExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitMapExpression'>
        );
      }
      case 'map-entry': {
        if (!this.methods.visitMapEntryExpression) break;
        return this.visitMapEntryExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitMapEntryExpression'>
        );
      }
      case 'query': {
        if ('dialect' in expressionNode && expressionNode.dialect === 'promql') {
          if (!this.methods.visitPromqlExpression) break;
          return this.visitPromqlExpression(
            parent,
            expressionNode,
            input as types.VisitorInput<Methods, 'visitPromqlExpression'>
          );
        }
        if (
          !this.methods.visitQuery ||
          expressionNode.type !== 'query' ||
          !('commands' in expressionNode)
        )
          break;
        return this.visitQuery(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitQuery'>
        );
      }
      case 'lambda': {
        if (!this.methods.visitLambdaExpression) break;
        return this.visitLambdaExpression(
          parent,
          expressionNode,
          input as types.VisitorInput<Methods, 'visitLambdaExpression'>
        );
      }
      case 'parens': {
        if (this.methods.visitParensExpression) {
          const result = this.visitParensExpression(
            parent,
            expressionNode,
            input as types.VisitorInput<Methods, 'visitParensExpression'>
          );
          if (result) return result;
        }
        // Parens wraps subqueries: can return null to let comments attach to nodes inside the subquery
        break;
      }
    }
    return this.visitExpressionGeneric(
      parent,
      expressionNode,
      input as types.VisitorInput<Methods, 'visitExpression'>
    );
  }

  public visitQuery(
    parent: contexts.VisitorContext | null,
    node: ESQLAstQueryExpression,
    input: types.VisitorInput<Methods, 'visitQuery'>
  ): types.ExpressionVisitorOutput<Methods> {
    const context = new contexts.QueryVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitQuery', context, input);
  }

  public visitColumnExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLColumn,
    input: types.VisitorInput<Methods, 'visitColumnExpression'>
  ): types.VisitorOutput<Methods, 'visitColumnExpression'> {
    const context = new contexts.ColumnExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitColumnExpression', context, input);
  }

  public visitSourceExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLSource,
    input: types.VisitorInput<Methods, 'visitSourceExpression'>
  ): types.VisitorOutput<Methods, 'visitSourceExpression'> {
    const context = new contexts.SourceExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitSourceExpression', context, input);
  }

  public visitFunctionCallExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLFunction,
    input: types.VisitorInput<Methods, 'visitFunctionCallExpression'>
  ): types.VisitorOutput<Methods, 'visitFunctionCallExpression'> {
    const context = new contexts.FunctionCallExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitFunctionCallExpression', context, input);
  }

  public visitLiteralExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLLiteral,
    input: types.VisitorInput<Methods, 'visitLiteralExpression'>
  ): types.VisitorOutput<Methods, 'visitLiteralExpression'> {
    const context = new contexts.LiteralExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitLiteralExpression', context, input);
  }

  public visitListLiteralExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLList,
    input: types.VisitorInput<Methods, 'visitListLiteralExpression'>
  ): types.VisitorOutput<Methods, 'visitListLiteralExpression'> {
    const context = new contexts.ListLiteralExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitListLiteralExpression', context, input);
  }

  public visitInlineCastExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLInlineCast,
    input: types.VisitorInput<Methods, 'visitInlineCastExpression'>
  ): types.VisitorOutput<Methods, 'visitInlineCastExpression'> {
    const context = new contexts.InlineCastExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitInlineCastExpression', context, input);
  }

  public visitOrderExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLOrderExpression,
    input: types.VisitorInput<Methods, 'visitOrderExpression'>
  ): types.VisitorOutput<Methods, 'visitOrderExpression'> {
    const context = new contexts.OrderExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitOrderExpression', context, input);
  }

  public visitIdentifierExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLIdentifier,
    input: types.VisitorInput<Methods, 'visitIdentifierExpression'>
  ): types.VisitorOutput<Methods, 'visitIdentifierExpression'> {
    const context = new contexts.IdentifierExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitIdentifierExpression', context, input);
  }

  public visitMapExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLMap,
    input: types.VisitorInput<Methods, 'visitMapExpression'>
  ): types.VisitorOutput<Methods, 'visitMapExpression'> {
    const context = new contexts.MapExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitMapExpression', context, input);
  }

  public visitMapEntryExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLMapEntry,
    input: types.VisitorInput<Methods, 'visitMapEntryExpression'>
  ): types.VisitorOutput<Methods, 'visitMapEntryExpression'> {
    const context = new contexts.MapEntryExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitMapEntryExpression', context, input);
  }

  public visitLambdaExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLLambda,
    input: types.VisitorInput<Methods, 'visitLambdaExpression'>
  ): types.VisitorOutput<Methods, 'visitLambdaExpression'> {
    const context = new contexts.LambdaExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitLambdaExpression', context, input);
  }

  public visitParensExpression(
    parent: contexts.VisitorContext | null,
    node: ESQLParens,
    input: types.VisitorInput<Methods, 'visitParensExpression'>
  ): types.VisitorOutput<Methods, 'visitParensExpression'> {
    const context = new contexts.ParensExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitParensExpression', context, input);
  }

  public visitPromqlExpression(
    parent: contexts.VisitorContext | null,
    node: PromQLAstQueryExpression,
    input: types.VisitorInput<Methods, 'visitPromqlExpression'>
  ): types.VisitorOutput<Methods, 'visitPromqlExpression'> {
    const context = new contexts.PromqlExpressionVisitorContext(this, node, parent);
    return this.visitWithSpecificContext('visitPromqlExpression', context, input);
  }
}

// #endregion
