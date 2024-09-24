import {
  MatLabel,
  MatProgressSpinner,
  MatTooltip,
  SharedModule
} from "./chunk-QXCWWFIZ.js";
import {
  DatePipe
} from "./chunk-QGOMQCPU.js";
import {
  EventEmitter,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-IAZ5COUM.js";

// src/app/shared/components/transcript-thred/transcript-thred.component.ts
function TranscriptThredComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275listener("click", function TranscriptThredComponent_Conditional_14_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCitationsfn());
    });
    \u0275\u0275text(1, "View Citations");
    \u0275\u0275elementEnd();
  }
}
function TranscriptThredComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
  if (rf & 2) {
    \u0275\u0275property("diameter", 50);
  }
}
var TranscriptThredComponent = class _TranscriptThredComponent {
  constructor() {
    this.optimizedTranscriptValue = "";
    this.isContentEditable = false;
    this.transcriptValue = "";
    this.isLoading = false;
    this.showCitations = new EventEmitter();
    this.copyToClipBoard = new EventEmitter();
  }
  ngOnInit() {
  }
  panelOpenState() {
  }
  showCitationsfn() {
    this.showCitations.emit();
  }
  copyToClipBoardfn(type) {
    this.copyToClipBoard.emit(type);
  }
  static {
    this.\u0275fac = function TranscriptThredComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TranscriptThredComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TranscriptThredComponent, selectors: [["transcript-thred"]], inputs: { optimizedTranscriptValue: "optimizedTranscriptValue", isContentEditable: "isContentEditable", transcriptValue: "transcriptValue", isLoading: "isLoading", transcriptData: "transcriptData", citation: "citation" }, outputs: { showCitations: "showCitations", copyToClipBoard: "copyToClipBoard" }, standalone: true, features: [\u0275\u0275ProvidersFeature([DatePipe]), \u0275\u0275StandaloneFeature], decls: 26, vars: 11, consts: [[1, "row", "mt-3", "transcript_box"], [1, "col-12", "title_header"], [1, "time"], [1, "audio_file"], ["controls", ""], [3, "src"], [1, "transcriptWrapper", "h-100", "col-12", "col-sm-12", "col-md-6", "col-lg-6"], [1, "row"], [1, "col-6"], [1, "control-label"], [1, "col-6", "d-flex", "align-items-center", "justify-content-end"], ["type", "button", 1, "btn"], ["matTooltip", "copy", 1, "btn", "copy-btn", "p-0", "mb-1", 3, "click"], ["src", "../../../../assets/copy.svg", "alt", "copy"], [1, "original-transcript", 3, "innerHTML", "id"], [1, "optimizedtranscriptWrapper", "h-100", "col-12", "col-sm-12", "col-md-6", "col-lg-6"], [1, "control-label", "d-flex", "align-items-center"], [1, "loaderWrapper"], [1, "optimized-transcript", "suggestionBox", 3, "innerHTML", "contentEditable"], ["strokeWidth", "6", 1, "loader", 3, "diameter"], ["type", "button", 1, "btn", 3, "click"]], template: function TranscriptThredComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275text(3);
        \u0275\u0275pipe(4, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3)(6, "audio", 4);
        \u0275\u0275element(7, "source", 5);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(8, "div", 6)(9, "div", 7)(10, "div", 8)(11, "mat-label", 9);
        \u0275\u0275text(12, "Transcript");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 10);
        \u0275\u0275template(14, TranscriptThredComponent_Conditional_14_Template, 2, 0, "a", 11);
        \u0275\u0275elementStart(15, "button", 12);
        \u0275\u0275listener("click", function TranscriptThredComponent_Template_button_click_15_listener() {
          return ctx.copyToClipBoardfn("transcript");
        });
        \u0275\u0275element(16, "img", 13);
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(17, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 15)(19, "div", 7)(20, "div", 8)(21, "mat-label", 16);
        \u0275\u0275text(22, "Optimized Transcript ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 17);
        \u0275\u0275element(24, "div", 18);
        \u0275\u0275template(25, TranscriptThredComponent_Conditional_25_Template, 1, 1, "mat-spinner", 19);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 8, ctx.transcriptData == null ? null : ctx.transcriptData.created_at, "medium"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("src", ctx.transcriptData == null ? null : ctx.transcriptData.file_url, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.citation && ctx.citation.length ? 14 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("innerHTML", ctx.transcriptValue, \u0275\u0275sanitizeHtml)("id", "trnascriptBox-" + (ctx.transcriptData == null ? null : ctx.transcriptData.index));
        \u0275\u0275advance(7);
        \u0275\u0275property("innerHTML", ctx.optimizedTranscriptValue, \u0275\u0275sanitizeHtml)("contentEditable", ctx.isContentEditable);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isLoading ? 25 : -1);
      }
    }, dependencies: [SharedModule, MatLabel, MatTooltip, MatProgressSpinner, DatePipe], styles: ["\n\n.transcript_box[_ngcontent-%COMP%] {\n  background-color: rgba(196, 154, 255, 0.1);\n  padding: 20px;\n  border-radius: 4px;\n  border: 1px solid #ddd;\n}\n.transcript_box[_ngcontent-%COMP%]   .title_header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid #ddd;\n  padding-bottom: 10px;\n  margin-bottom: 10px;\n}\n.transcript_box[_ngcontent-%COMP%]   .loaderWrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.transcript_box[_ngcontent-%COMP%]   .loaderWrapper[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n}\n.transcript_box[_ngcontent-%COMP%]   .original-transcript[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  min-height: 272px;\n  max-height: 272px;\n  padding: 20px;\n  background-color: #fff;\n}\n.transcript_box[_ngcontent-%COMP%]   .optimizedtranscriptWrapper[_ngcontent-%COMP%]   .optimizedtranscriptControl[_ngcontent-%COMP%] {\n  position: relative;\n}\n.transcript_box[_ngcontent-%COMP%]   .suggestionBox[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  overflow-y: auto;\n  min-height: 272px;\n  max-height: 272px;\n  position: relative;\n  padding: 20px;\n  background-color: #fff;\n}\n.transcript_box[_ngcontent-%COMP%]   .highlight[_ngcontent-%COMP%] {\n  color: red !important;\n}\n/*# sourceMappingURL=transcript-thred.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TranscriptThredComponent, { className: "TranscriptThredComponent", filePath: "src\\app\\shared\\components\\transcript-thred\\transcript-thred.component.ts", lineNumber: 14 });
})();

export {
  TranscriptThredComponent
};
//# sourceMappingURL=chunk-66OY6PAO.js.map
