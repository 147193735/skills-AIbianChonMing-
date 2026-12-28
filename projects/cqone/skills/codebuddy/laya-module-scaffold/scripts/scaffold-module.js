#!/usr/bin/env node
/**
 * cqone / Laya 业务模块脚手架
 *
 * 用法:
 *   node scripts/scaffold-module.js <moduleName> --biz|--acts [mode] [options]
 *
 * 选项:
 *   --project <path>   目标项目根目录（默认 cwd）
 *   --lite|--standard|--full
 *   --dry-run          预览
 *   --force            覆盖已存在文件
 */

const fs = require("fs");
const path = require("path");
const os = require("os");

/** 脚手架清单只写 MyFeatures，禁止落入 cqone 工程（易误提交 SVN） */
const MY_FEATURES_ROOT = process.env.MY_FEATURES
    || path.join(os.homedir(), "Desktop", "MyFeatures");
const MY_FEATURES_CHECKLISTS = path.join(MY_FEATURES_ROOT, "checklists");

function usage() {
    console.log(`用法: node scripts/scaffold-module.js <moduleName> --biz|--acts [mode] [options]

模式 (默认 standard):
  --lite       仅生成 data/view 骨架
  --standard   + 自动补 Modules.ts / Fns.ts（FnId 占位）
  --full       + Pop / Mo + 手动清单

选项:
  --project <path>  目标项目根（含 src/script）
  --dry-run         预览
  --force           覆盖已存在模块文件
`);
}

function parseArgs(argv) {
    const positional = [];
    let scope = null;
    let mode = "standard";
    let dryRun = false;
    let force = false;
    let projectRoot = process.cwd();

    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === "--biz") scope = "biz";
        else if (arg === "--acts") scope = "acts";
        else if (arg === "--lite") mode = "lite";
        else if (arg === "--standard") mode = "standard";
        else if (arg === "--full") mode = "full";
        else if (arg === "--dry-run") dryRun = true;
        else if (arg === "--force") force = true;
        else if (arg === "--project") {
            projectRoot = path.resolve(argv[++i] || "");
            if (!projectRoot) {
                console.error("--project 需要路径");
                process.exit(1);
            }
        } else if (arg.startsWith("-")) {
            console.error(`未知参数: ${arg}`);
            usage();
            process.exit(1);
        } else positional.push(arg);
    }

    if (positional.length !== 1 || !scope) {
        usage();
        process.exit(1);
    }

    return { moduleName: positional[0], scope, mode, dryRun, force, projectRoot };
}

function toPascalCase(name) {
    return name
        .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
        .replace(/^(.)/, (c) => c.toUpperCase());
}

function buildNames(moduleName, scope) {
    const folder = moduleName.replace(/\\/g, "/").split("/").pop();
    let pascal = toPascalCase(folder);
    if (scope === "acts" && !pascal.startsWith("Act")) {
        pascal = "Act" + pascal;
    }
    return {
        folder,
        pascal,
        dataClass: `${pascal}Data`,
        eventClass: `${pascal}Event`,
        constClass: `${pascal}Const`,
        winClass: `${pascal}Win`,
        popClass: `${pascal}Pop`,
        moClass: `${pascal}Mo`,
        fguiPkg: pascal,
    };
}

function relImport(fromFile, targetFile) {
    const fromDir = path.dirname(fromFile);
    let rel = path.relative(fromDir, targetFile).replace(/\\/g, "/");
    if (!rel.startsWith(".")) rel = "./" + rel;
    return rel.replace(/\.ts$/, "");
}

function today() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function ensureDir(dir, dryRun) {
    if (dryRun) return;
    fs.mkdirSync(dir, { recursive: true });
}

function writeFile(filePath, content, { dryRun, force }) {
    if (fs.existsSync(filePath) && !force) {
        console.log(`  跳过(已存在): ${filePath}`);
        return false;
    }
    console.log(`  创建: ${filePath}`);
    if (!dryRun) fs.writeFileSync(filePath, content, "utf8");
    return true;
}

function dataTemplate(names, desc) {
    return `import ModuleData from "../../../core/module/ModuleData";

/**
 * ${desc}
 * @author zhangyongkang
 * @since ${today()}
 */
export default class ${names.dataClass} extends ModuleData {

    static readonly I = new ${names.dataClass}();

    init(): void {

    }

}
`;
}

function eventTemplate(names, desc) {
    return `/**
 * ${desc}
 * @author zhangyongkang
 * @since ${today()}
 */
export default class ${names.eventClass} {

    static readonly CHANGE = "CHANGE";

}
`;
}

function constTemplate(names, desc) {
    return `/**
 * ${desc}
 * @author zhangyongkang
 * @since ${today()}
 */
export default class ${names.constClass} {

}
`;
}

function winTemplate(names, desc, scope, srcRoot) {
    const viewFile = path.join(srcRoot, scope, names.folder, "view", `${names.winClass}.ts`);
    const dataImport = relImport(viewFile, path.join(srcRoot, scope, names.folder, "data", `${names.dataClass}.ts`));
    const eventImport = relImport(viewFile, path.join(srcRoot, scope, names.folder, "data", `${names.eventClass}.ts`));
    const baseWin = scope === "acts"
        ? `import ActWin from "../../../biz/act/view/ActWin";`
        : `import Win from "../../fn/view/Win";`;
    const extendsWin = scope === "acts" ? "ActWin" : "Win";
    const superCall = scope === "acts"
        ? `        super("${names.fguiPkg}", "${names.winClass}");\n        // TODO: 设置 actFnId`
        : `        super("${names.fguiPkg}", "${names.winClass}");`;

    return `${baseWin}
import ${names.dataClass} from "${dataImport}";
import ${names.eventClass} from "${eventImport}";

/**
 * ${desc}
 * @author zhangyongkang
 * @since ${today()}
 */
export default class ${names.winClass} extends ${extendsWin} {

    constructor() {
${superCall}
    }

    initUi(): void {
        super.initUi();
    }

    onAddedToStage(): void {
        super.onAddedToStage();
        this.listenMgr.on(${names.dataClass}.I, ${names.eventClass}.CHANGE, this, this.onDataChange);
    }

    initData(): void {
        super.initData();
    }

    private onDataChange(): void {

    }

}
`;
}

function popTemplate(names, desc, scope, srcRoot) {
    const viewFile = path.join(srcRoot, scope, names.folder, "view", `${names.popClass}.ts`);
    const dataImport = relImport(viewFile, path.join(srcRoot, scope, names.folder, "data", `${names.dataClass}.ts`));

    return `import Win from "../../fn/view/Win";
import WinShowStrategy from "../../fn/data/WinShowStrategy";
import ${names.dataClass} from "${dataImport}";

/**
 * ${desc}
 * @author zhangyongkang
 * @since ${today()}
 */
export default class ${names.popClass} extends Win {

    constructor() {
        super("${names.fguiPkg}", "${names.popClass}", WinShowStrategy.POP);
    }

    initUi(): void {

    }

    initData(): void {

    }

}
`;
}

function moTemplate(names, desc) {
    return `/**
 * ${desc}
 * @author zhangyongkang
 * @since ${today()}
 */
export default class ${names.moClass} {

}
`;
}

// 按当前注册区定位，旧 @scaffold 标记可能已落在历史注册中间。
function appendRegistration(content, names, scope, isData) {
    const eol = content.includes("\r\n") ? "\r\n" : "\n";
    const lines = content.split(eol);
    const name = isData ? names.dataClass : names.winClass;
    const sub = isData ? "data" : "view";
    const importLine = 'import ' + name + ' from "../../' + scope + '/' + names.folder + '/' + sub + '/' + name + '";';
    const method = isData ? /^    static datas\(\)/ : /^    static init\(\)/;
    const start = lines.findIndex(line => method.test(line));
    const end = lines.findIndex((line, i) => i > start && /^    \}\s*$/.test(line));
    if (start < 0 || end < 0) throw new Error("无法定位注册方法 " + name);

    const body = lines.slice(start + 1, end);
    const registered = isData
        ? body.some(line => line.trim().replace(/,$/, "") === name + ".I")
        : body.some(line => line.trimStart().startsWith("FnMo.reg(") && line.replace(/\s/g, "").includes("," + name + ")"));
    if (!registered) {
        let at = end;
        if (isData) {
            at = lines.findIndex((line, i) => i > start && i < end && /^        \];\s*$/.test(line));
            if (at < 0) throw new Error("无法定位 Modules.datas 数组末尾");
            const last = lines.findIndex((line, i) => i > start && i < at && /^\s*RelateFnData\.I,?\s*$/.test(line));
            if (last >= 0) {
                at = last;
                while (at > start && lines[at - 1].trimStart().startsWith("//")) at--;
            }
        }
        while (at > start && !lines[at - 1].trim()) at--;
        if (isData && /^\s*\w+\.I\s*$/.test(lines[at - 1])) lines[at - 1] += ",";
        lines.splice(at, 0, isData ? "            " + name + ".I," : "        FnMo.reg(FnId.TODO, " + name + "); // TODO: FnId");
    }

    if (!lines.some(line => line.trim().replace(/'/g, '"').replace(/;?$/, ";") === importLine)) {
        let at = start;
        while (at > 0 && !/^import .+ from ["'].*["'];\s*$/.test(lines[at - 1])) at--;
        if (!at) throw new Error("无法定位 import 区末尾 " + name);
        lines.splice(at, 0, importLine);
    }
    return lines.join(eol);
}

function patchConf(names, scope, confView, { dryRun }) {
    const updates = ["Modules.ts", "Fns.ts"].map(file => {
        const target = path.join(confView, file);
        const content = fs.readFileSync(target, "utf8");
        const next = appendRegistration(content, names, scope, file === "Modules.ts");
        return { target, content, next };
    });
    for (const { target, content, next } of updates) {
        if (content === next) continue;
        console.log("  更新: " + target);
        if (!dryRun) fs.writeFileSync(target, next, "utf8");
    }
}

function writeChecklist(names, scope) {
    return `# ${names.pascal} 模块 — 手动注册清单
# 生成时间: ${today()}
# 禁止写入 cqone 工程目录（易误提交 SVN）；本文件仅存于 MyFeatures/checklists/
# 模块: ${scope}/${names.folder}
# Protos / RedDots 不自动改 conf，请手工完成。
# 注册及 import 按各分组末尾顺延，保留固定末项，使用 SVN/Git diff 复核。

## 1. FnId
# 在 src/script/conf/data/FnId.ts 增加枚举值
# 将 Fns.ts 中 FnId.TODO 替换为实际 FnId

## 2. Protos.ts
# import { SC???Po } from "../../proto/netProto";
# NetMsgHandler.reg(SC???.cmd, ${names.dataClass}.I, ${names.dataClass}.I.onSC???);

## 3. RedDots.ts（可选）
# static readonly ${names.pascal.toUpperCase()} = RedDotMo.createChildOfFn(FnId.TODO);

## 4. Wins.ts（非 Fn 弹窗）
# WinMo.reg(WinId.TODO, ${names.popClass});

## 5. BasicViews.ts（FGUI 自定义类）
# fgui.UIObjectFactory.setExtension(...)

## 6. IDEA 格式化
# 选中模块目录 → Ctrl+Alt+L（scheme: tuoqi）
`;
}

function main() {
    const args = parseArgs(process.argv.slice(2));
    const srcRoot = path.join(args.projectRoot, "src", "script");
    if (!fs.existsSync(srcRoot)) {
        console.error(`未找到 src/script: ${srcRoot}`);
        process.exit(1);
    }

    const names = buildNames(args.moduleName, args.scope);
    const moduleDir = path.join(srcRoot, args.scope, names.folder);
    const dataDir = path.join(moduleDir, "data");
    const viewDir = path.join(moduleDir, "view");
    const desc = `${names.pascal}模块`;
    const opts = { dryRun: args.dryRun, force: args.force };

    console.log(`\n脚手架: ${args.scope}/${names.folder} (${args.mode})`);
    console.log(`项目: ${args.projectRoot}${args.dryRun ? " [dry-run]" : ""}\n`);

    ensureDir(dataDir, args.dryRun);
    ensureDir(viewDir, args.dryRun);

    writeFile(path.join(dataDir, `${names.dataClass}.ts`), dataTemplate(names, desc), opts);
    writeFile(path.join(dataDir, `${names.eventClass}.ts`), eventTemplate(names, desc), opts);
    writeFile(path.join(dataDir, `${names.constClass}.ts`), constTemplate(names, desc), opts);
    writeFile(path.join(viewDir, `${names.winClass}.ts`), winTemplate(names, desc, args.scope, srcRoot), opts);

    if (args.mode === "full") {
        writeFile(path.join(viewDir, `${names.popClass}.ts`), popTemplate(names, `${names.pascal}弹窗`, args.scope, srcRoot), opts);
        writeFile(path.join(dataDir, `${names.moClass}.ts`), moTemplate(names, `${names.pascal}模型`), opts);
        // 清单只进 MyFeatures/checklists，绝不写入工程模块目录
        ensureDir(MY_FEATURES_CHECKLISTS, args.dryRun);
        const checklistPath = path.join(MY_FEATURES_CHECKLISTS, `${names.folder}.scaffold-checklist.txt`);
        writeFile(checklistPath, writeChecklist(names, args.scope), { ...opts, force: true });
        console.log(`  清单(MyFeatures): ${checklistPath}`);
    }

    if (args.mode === "standard" || args.mode === "full") {
        patchConf(names, args.scope, path.join(srcRoot, "conf", "view"), args);
    }

    console.log("\n完成。请在 IDEA 中对新建文件 Ctrl+Alt+L 格式化。\n");
}

try {
    main();
} catch (err) {
    console.error("错误:", err.message);
    process.exit(1);
}
