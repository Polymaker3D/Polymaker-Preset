// i18n.js — Single source of truth for all UI translations.
// To add a new language: add a new key block below and a <li> in the lang dropdown in index.html.

var I18N = (function () {
  var LOGO_SRC = {
    en: './assets/logo/Polymaker%20Teal.png',
    zh: './assets/logo/Chinese_NoSlogan_Teal.png'
  };

  var TRANSLATIONS = {
    en: {
      // Hero
      'hero.logo.alt': 'Polymaker',
      'hero.title': 'Filament Presets',
      'hero.desc': 'Select your slicer to view and download Polymaker print profiles and filament presets for Bambu Studio, OrcaSlicer, ElegooSlicer, and PrusaSlicer',
      'hero.howto': 'How to use?',
      'product.htPlaPro.title': 'Introducing Polymaker™ HT-PLA Pro',
      'product.htPlaPro.tagline': 'Heat Ready. Impact Ready. Still PLA.',
      'product.htPlaPro.cta': 'Learn More',

      // LayerHub banner
      'banner.title': 'Official Presets + Global Creators',
      'banner.title.line2': 'All on LayerHub',
      'banner.subtitle': 'Not finding the filament preset you\'re interested in?<br>LayerHub is a community platform where you can discover official picks alongside presets shared by creators worldwide – and share your own too.',
      'banner.submit': 'Explore Now',

      // Filters
      'filter.slicer.label': 'Select Your Slicer',
      'filter.slicer.placeholder': 'Select Slicer',
      'filter.slicer.notice': 'Each preset we provide is tuned for a specific combination of material, printer model, and slicer. If a preset is unavailable for your slicer but available for another, you can adapt it manually.',
      'filter.slicer.guide': 'Open conversion guide',
      'filter.series.label': 'Series',
      'filter.brand.label': 'Printer Brand',
      'filter.model.label': 'Printer Model',
      'filter.all': 'All',
      'filter.all.series': 'All Series',
      'filter.all.brands': 'All Brands',
      'filter.all.models': 'All Models',
      'filter.strict': 'Strict mode: Only show presets made specifically for this printer',

      // List / table
      'list.title': 'Presets',
      'list.loading': 'Loading\u2026',
      'list.count': '{n} presets in {m} materials.',
      'list.failed': 'Failed to load: {msg}',
      'table.material': 'Material',
      'table.brand': 'Printer Brand',
      'table.printer': 'Printer',
      'table.compatible': 'Compatible Printers',
      'table.modified': 'Last Modified',
      'table.action': 'Download Action',

      // Buttons
      'btn.download.selected': 'Download Selected',
      'btn.download.selected.loading': 'Loading...',
      'btn.download.bundle': 'Download Bundle (.bbsflmt)',
      'btn.download.bundle.loading': 'Loading...',

      // Folder row
      'folder.presets': '{n} presets',
      'folder.expand': 'Click to expand',

      // Alerts / errors
      'alert.no.bambu': 'No BambuStudio presets available to download. Please make sure BambuStudio is selected as the slicer.',
      'alert.no.presets': 'No presets provided',
      'alert.load.failed': 'Failed to load preset data. Please check your connection and try again.',
      'alert.error.loading': 'Error loading presets: {msg}',
      'alert.invalid.url': 'Invalid preset URL',
      'alert.error.preset': 'Error loading preset: {msg}. Please try again.',
      'alert.error.download': 'Error downloading preset: {msg}',

      // Duplicate modal
      'dup.title': '\u26a0\ufe0f Duplicate Files Detected',
      'dup.intro': 'Multiple presets are generating the same filename. Please select which preset to keep for each duplicate:',
      'dup.for.printer': 'For printer: {name}',
      'dup.use.profile': 'Use {name} profile',
      'dup.compatible': 'Compatible with: {list}',
      'dup.cancel': 'Cancel',
      'dup.confirm': 'Confirm Export',

      // BambuStudio Restart Warning Modal
      'modal.restart.title': '\u26a0\ufe0f Restart BambuStudio Required',
      'modal.restart.message': '<strong>Important:</strong> After importing presets into BambuStudio, you <strong>must restart the slicer</strong> before slicing and printing. Failure to restart may cause incorrect settings to be applied.',
      'modal.restart.link': 'View GitHub Issue #10583 \u2192',
      'modal.restart.cancel': 'Cancel',
      'modal.restart.confirm': 'Continue Download',
      'modal.missingvariant.title': '⚠️ Some Nozzle Options Have No Preset',
      'modal.missingvariant.intro': "Some selected presets don't include every nozzle/extruder option for this printer. We didn't make presets for these variants:",
      'modal.missingvariant.note': "You can still download — those nozzle options just won't have tuned values.",
      'modal.missingvariant.ack': 'Continue Download',

      'modal.convert.title': 'How to Import Bambu Studio Presets into Orca Slicer',
      'modal.convert.warning': 'WARNING: Polymaker does not officially support manual preset conversion. Conversion can remove settings, assign incorrect values, or cause other parameter errors. These errors can cause unpredictable printing results. Review all imported parameters and run a test print before you use the converted preset.',
      'modal.convert.intro': "This guide explains how to import print profiles from Bambu Studio, or another printer brand's slicer, into Orca Slicer.",
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">Select Printer and Filament</h3><p>In Bambu Studio, first make sure you have correctly selected the <b>Printer</b> and <b>Filament</b> you want to export, and have applied the parameter configurations you wish to export.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Printer and filament selection in Bambu Studio" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save Project As 3MF File</h3><p>Once configured, click on the File menu and select <b>Save Project As</b> to save the current project as a <code>.3mf</code> file.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Save Project As command in Bambu Studio" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Open Project in Orca Slicer</h3><p>Open Orca Slicer, click <b>Open Project</b> in the File menu, or drag the saved <code>.3mf</code> file into the Orca Slicer window.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Open Project command in Orca Slicer" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Review Import Errors</h3><p>Orca Slicer can show errors for unsupported parameters while it opens the file. Review each message, then confirm or close it to continue.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Unsupported parameter message in Orca Slicer" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Edit Filament</h3><p>After the project loads, find the imported filament and process settings in the left panel. Click the <b>Edit</b> button next to the filament. Check the parameters, then click the <b>Save</b> icon.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Edit filament settings in Orca Slicer" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save as User Preset</h3><p>In the save dialog, select <b>User preset</b>, then confirm the save. Orca Slicer will store the configuration as a custom preset.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Save as User preset option in Orca Slicer" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Check Correctness</h3><p>Check the imported process and filament parameters, including layer height, extruder temperature, bed temperature, and speed. Compare them with the original Bambu Studio settings before you print.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Imported preset parameters in Orca Slicer" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': 'After you save the custom preset, you can select it directly from the Orca Slicer preset menu.',

      // Install modal
      'modal.install.title': '\ud83d\udce6 Manual Installation',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': 'Method 1: Bundle Method (Recommended)',
      'modal.bambu.method1.steps': [
        'Download the preset <strong>.bbsflmt</strong> file (or bundle ZIP) from the <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">download page</a>.',
        'If it\'s a ZIP file, unzip it to extract the .bbsflmt file(s).',
        'Open Bambu Studio.',
        'Go to <strong>File</strong> \u2192 <strong>Import</strong> \u2192 <strong>Import Preset...</strong>.',
        'Select the <strong>.bbsflmt</strong> file(s).',
        'Click on a material in the project consumables list, select the imported custom preset, and the preset will appear in the preset list.'
      ],
      'modal.bambu.method1.note': '<strong>Note:</strong> .bbsflmt bundles are only available for BambuStudio. The bundle download button appears when BambuStudio presets are selected.',
      'modal.bambu.method2.title': 'Method 2: Individual File Method',
      'modal.bambu.method2.steps': [
        'Download the preset JSON file (or single-file ZIP) from the <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">download page</a>.',
        'Open Bambu Studio.',
        'Go to <strong>File</strong> \u2192 <strong>Import</strong> \u2192 <strong>Import Preset...</strong>.',
        'Select a JSON or ZIP file.',
        'Click on a material in the project consumables list, select the imported custom preset, and the preset will appear in the preset list.'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        'Download the preset as <strong>JSON</strong> or <strong>single-file ZIP</strong> from the <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">download page</a>.',
        'Open OrcaSlicer or ElegooSlicer.',
        'Go to <strong>File</strong> \u2192 <strong>Import</strong>:<ul><li>For a <strong>JSON</strong> file: choose <strong>Import Configs...</strong> (OrcaSlicer) or <strong>Import Preset...</strong> (ElegooSlicer), then select the JSON file.</li><li>For a <strong>ZIP</strong> file: choose <strong>Import Zip Archive...</strong> (or the equivalent, e.g. "Import Zip Archive\u2026" in ElegooSlicer), then select the ZIP file (no need to unzip).</li></ul>',
        'The preset will appear in your preset list.'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        'Download the preset as an <strong>INI</strong> file from the <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">download page</a>.',
        'Open PrusaSlicer.',
        'Go to <strong>File</strong> \u2192 <strong>Import</strong> \u2192 <strong>Import Config...</strong>, then select the INI file.',
        'The filament preset will appear in your preset list.'
      ],

      // Known Issues
      'issues.title': 'Known Issues',
      'issues.resolved.title': 'Resolved Issues',
      'issues.import.title': 'BambuStudio Preset Import Mismatch - Fixed',
      'issues.import.issue': '<strong>Issue:</strong> BambuStudio matches filament presets to printers by checking whether the full printer preset name (e.g. "Bambu Lab X1 Carbon 0.4 nozzle") appears inside the preset\'s <code>name</code> field. Polymaker source files use the abbreviation <code>@BBL X1</code>, so the substring check fails and AMS slot temperature / type do not populate when assigning the imported filament.',
      'issues.import.solution': '<strong>Solution:</strong> This website now automatically splits BambuStudio downloads into per-printer files and rewrites the <code>name</code> field to contain the full printer preset name. Download presets using the <strong>JSON</strong> or <strong>.bbsflmt</strong> buttons on this page — do not copy raw JSON files directly from GitHub.',
      'issues.import.link': 'View GitHub Issue #14 \u2192',
      'issues.p2s.title': 'P2S Overheating Issue - Temporary Fix Applied',
      'issues.p2s.issue': '<strong>Issue:</strong> P2S printer may overheat when printing materials with vitrification temperature > 50\u00b0C due to starting G-code issues.',
      'issues.p2s.solution': '<strong>Solution:</strong> We have implemented a temporary fix by adding cooling G-code commands to P2S presets with vitrification temperature > 50\u00b0C. This is a temporary workaround until Bambu Lab fixes this issue.',
      'issues.p2s.link': 'View BambuStudio Issue #8801 \u2192',
      'issues.p2s.credits': 'Thanks to alexbreinig and capsel22 for identifying this issue.',
      'issues.restart.title': 'BambuStudio Restart Required After Import',
      'issues.restart.issue': '<strong>Issue:</strong> BambuStudio may not correctly apply newly imported filament presets until the application is restarted. Slicing or printing without restarting may use incorrect temperature, flow rate, or other filament settings.',
      'issues.restart.solution': '<strong>Solution:</strong> Always restart BambuStudio after importing Polymaker presets, before you start slicing or printing. A warning popup will also remind you when downloading BambuStudio presets from this page.',
      'issues.restart.link': 'View BambuStudio Issue #10583 \u2192',
      'issues.aux.title': 'Missing Presets for Some Nozzle / Extruder Options',
      'issues.aux.issue': '<strong>Issue:</strong> Bambu Lab printers that offer more than one extruder/nozzle option (such as the multi-nozzle X2D and the H2 series) store a separate set of values for each option \u2014 <code>Direct Drive Standard</code>, <code>Direct Drive High Flow</code>, <code>Bowden Standard</code>, and <code>Bowden High Flow</code> \u2014 inside a single filament preset. For some materials we have only tuned the main option (usually <code>Direct Drive Standard</code>), so the other nozzle options, including the auxiliary (Bowden) nozzle, are left empty and have no tuned values.',

      // Footer
      'footer.links': 'Links',
      'footer.social': 'Social Accounts',
      'footer.readme': 'For more information, see',
      'footer.readme.link': 'README',

      // Language switcher
      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      // Missing value fallbacks
      'value.unknown': 'Unknown',
      'value.unknown.filament': 'Unknown Filament',
      'value.none': '-',

      // Download button titles
      'title.download.json': 'Download preset file',
      'title.download.bundle': 'Download as BambuStudio Bundle',

      // Filename defaults
      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    zh: {
      // Hero
      'hero.logo.alt': '\u805a\u590d\u79d1\u6280',
      'hero.title': '耗材预设文件',
      'hero.desc': '选择您的切片软件，查看并下载适用于 Bambu Studio、OrcaSlicer、ElegooSlicer 和 PrusaSlicer 的 Polymaker 打印配置文件和耗材预设',
      'hero.howto': '如何使用？',
      'product.htPlaPro.title': '全新 Polymaker™ HT-PLA Pro',
      'product.htPlaPro.tagline': '耐热就绪，抗冲击就绪，依然是 PLA。',
      'product.htPlaPro.cta': '了解更多',

      // LayerHub banner
      'banner.title': '官方预设 + 全球创作者',
      'banner.title.line2': '都在 LayerHub',
      'banner.subtitle': '没找到你感兴趣的耗材预设？<br>LayerHub 是一个社区平台，你可以在这里发现官方精选和全球创作者分享的预设，也可以分享你自己的作品。',
      'banner.submit': '立即探索',

      // Filters
      'filter.slicer.label': '选择切片软件',
      'filter.slicer.placeholder': '请选择',
      'filter.slicer.notice': '我们提供的每个预设均针对特定的耗材、打印机型号和切片软件组合进行调校。如果您的切片软件没有所需预设，但其他切片软件有可用预设，您可以手动进行转换。',
      'filter.slicer.guide': '打开转换指南',
      'filter.series.label': '耗材系列',
      'filter.brand.label': '打印机品牌',
      'filter.model.label': '打印机型号',
      'filter.all': '全部',
      'filter.all.series': '全部系列',
      'filter.all.brands': '全部品牌',
      'filter.all.models': '全部型号',
      'filter.strict': '严格模式：仅显示为该打印机专门制作的预设',

      // List / table
      'list.title': '预设列表',
      'list.loading': '加载中…',
      'list.count': '{m} 种耗材共 {n} 个预设。',
      'list.failed': '加载失败：{msg}',
      'table.material': '耗材',
      'table.brand': '打印机品牌',
      'table.printer': '打印机',
      'table.compatible': '兼容打印机',
      'table.modified': '最后修改',
      'table.action': '下载',

      // Buttons
      'btn.download.selected': '下载所选',
      'btn.download.selected.loading': '加载中...',
      'btn.download.bundle': '下载打包 (.bbsflmt)',
      'btn.download.bundle.loading': '加载中...',

      // Folder row
      'folder.presets': '{n} 个预设',
      'folder.expand': '点击展开',

      // Alerts / errors
      'alert.no.bambu': '没有可用的 BambuStudio 预设。请确保已选择 BambuStudio 为切片软件。',
      'alert.no.presets': '未提供预设',
      'alert.load.failed': '预设数据加载失败，请检查网络连接并重试。',
      'alert.error.loading': '加载预设出错：{msg}',
      'alert.invalid.url': '无效的预设链接',
      'alert.error.preset': '加载预设出错：{msg}，请重试。',
      'alert.error.download': '下载预设出错：{msg}',

      // Duplicate modal
      'dup.title': '⚠️ 检测到重复文件',
      'dup.intro': '多个预设生成了相同的文件名，请为每个重复选择保留哪个预设：',
      'dup.for.printer': '针对打印机：{name}',
      'dup.use.profile': '使用 {name} 配置文件',
      'dup.compatible': '兼容：{list}',
      'dup.cancel': '取消',
      'dup.confirm': '确认导出',

      // BambuStudio Restart Warning Modal
      'modal.restart.title': '⚠️ 需要重启 BambuStudio',
      'modal.restart.message': '<strong>重要提示：</strong>将预设导入 BambuStudio 后，在切片和打印前<strong>必须重启切片软件</strong>。如不重启，可能会导致设置错误。',
      'modal.restart.link': '查看 GitHub Issue #10583 \u2192',
      'modal.restart.cancel': '取消',
      'modal.restart.confirm': '继续下载',
      'modal.missingvariant.title': '⚠️ 部分喷嘴选项没有预设',
      'modal.missingvariant.intro': '所选的部分预设并未覆盖该打印机的全部喷嘴/挤出机选项。以下变体我们没有制作预设：',
      'modal.missingvariant.note': '你仍然可以下载 —— 这些喷嘴选项只是没有调校好的数值。',
      'modal.missingvariant.ack': '继续下载',

      'modal.convert.title': '如何将 Bambu Studio 预设文件导入到 Orca Slicer',
      'modal.convert.warning': '警告：Polymaker 不正式支持手动转换预设。转换过程可能导致设置丢失、数值错误或其他参数异常。这些问题可能造成不可预测的打印结果。使用转换后的预设前，请检查所有导入参数并进行测试打印。',
      'modal.convert.intro': '本指南介绍如何将 Bambu Studio 或其他打印机品牌自有切片软件中的打印配置导入到 Orca Slicer。',
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">选择设备和耗材</h3><p>在 Bambu Studio 中，确认已经选择要导出的<b>打印机设备</b>和<b>耗材类型</b>，并应用需要导出的参数配置。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-1.png" alt="在 Bambu Studio 中选择打印机和耗材" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">将项目另存为 3MF 文件</h3><p>配置完成后，打开文件菜单，选择<b>另存为</b>或<b>保存项目</b>，将当前项目保存为 <code>.3mf</code> 文件。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-2.png" alt="在 Bambu Studio 中将项目另存为 3MF 文件" width="1918" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">在 Orca Slicer 中打开项目</h3><p>打开 Orca Slicer，在文件菜单中选择<b>打开项目</b>，或将保存的 <code>.3mf</code> 文件拖到 Orca Slicer 主界面中。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-3.png" alt="在 Orca Slicer 中打开 3MF 项目" width="1919" height="1022" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">检查导入错误</h3><p>Orca Slicer 打开文件时，可能提示部分参数不受支持。请检查每条提示，然后确认或关闭提示以继续导入。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-4.png" alt="Orca Slicer 中不支持参数的提示" width="1919" height="1009" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">编辑耗材</h3><p>项目加载后，在左侧面板中找到导入的耗材和工艺配置。单击耗材旁边的<b>编辑按钮</b>，检查参数，然后单击上方的<b>保存图标</b>。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-5.png" alt="在 Orca Slicer 中编辑耗材设置" width="1894" height="996" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">保存为用户预设</h3><p>在保存对话框中选择 <b>User preset（用户预设）</b>，然后确认保存。Orca Slicer 会将该配置保存为自定义预设。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-6.png" alt="在 Orca Slicer 中选择用户预设" width="887" height="706" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">检查正确性</h3><p>检查导入的工艺和耗材参数，包括层高、挤出机温度、热床温度和速度。打印前，请将这些参数与 Bambu Studio 中的原始设置进行比较。</p><img class="conversion-step-image" src="assets/conversion-guide/zh-step-7.png" alt="检查 Orca Slicer 中导入的预设参数" width="1917" height="1006" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': '成功保存自定义预设后，您可以直接从 Orca Slicer 的预设下拉菜单中选择并使用该配置。',

      // Install modal
      'modal.install.title': '📦 手动安装',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': '方法一：打包模式（推荐）',
      'modal.bambu.method1.steps': [
        '从<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">下载页面</a>下载预设 <strong>.bbsflmt</strong> 文件（或打包 ZIP）。',
        '如果是 ZIP 文件，请解压以提取 .bbsflmt 文件。',
        '打开 Bambu Studio。',
        '进入 <strong>文件</strong> → <strong>导入</strong> → <strong>导入预设...</strong>。',
        '选择 <strong>.bbsflmt</strong> 文件。',
        '单击项目耗材列表中的耗材，即可选择导入的自定义预设'
      ],
      'modal.bambu.method1.note': '<strong>注意：</strong>.bbsflmt 打包仅适用于 BambuStudio。选择 BambuStudio 预设时，打包下载按钮才会显示。',
      'modal.bambu.method2.title': '方法二：单文件模式',
      'modal.bambu.method2.steps': [
        '从<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">下载页面</a>下载 JSON 文件（或单文件 ZIP）。',
        '打开 Bambu Studio。',
        '进入 <strong>文件</strong> → <strong>导入</strong> → <strong>导入预设...</strong>。',
        '选择 JSON 或 ZIP 文件。',
        '单击项目消耗品列表中的耗材，选择导入的自定义预设，预设将出现在预设列表中。'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        '从<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">下载页面</a>下载 <strong>JSON</strong> 或单文件 <strong>ZIP</strong>。',
        '打开 OrcaSlicer 或 ElegooSlicer。',
        '进入 <strong>文件</strong> → <strong>导入</strong>：<ul><li><strong>JSON</strong> 文件：选择 <strong>导入配置...</strong>（OrcaSlicer）或 <strong>导入预设...</strong>（ElegooSlicer）。</li><li><strong>ZIP</strong> 文件：选择 <strong>导入 ZIP 包...</strong>，无需解压。</li></ul>',
        '预设将出现在预设列表中。'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        '从<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">下载页面</a>下载 <strong>INI</strong> 文件。',
        '打开 PrusaSlicer。',
        '进入 <strong>文件</strong> → <strong>导入</strong> → <strong>导入配置...</strong>，然后选择该 INI 文件。',
        '耗材预设将出现在预设列表中。'
      ],

      // Known Issues
      'issues.title': '已知问题',
      'issues.resolved.title': '已解决问题',
      'issues.import.title': 'BambuStudio 预设导入不匹配 - 已修复',
      'issues.import.issue': '<strong>问题：</strong>BambuStudio 通过检查完整的打印机预设名称（例如 "Bambu Lab X1 Carbon 0.4 nozzle"）是否出现在预设的 <code>name</code> 字段中来匹配耗材预设。Polymaker 源文件使用缩写 <code>@BBL X1</code>，导致子字符串检查失败，分配导入的耗材到 AMS 槽位时温度/类型无法自动填充。',
      'issues.import.solution': '<strong>解决方案：</strong>本网站现已自动将 BambuStudio 下载拆分为按打印机分类的文件，并将 <code>name</code> 字段重写为完整的打印机预设名称。请使用本页面的 <strong>JSON</strong> 或 <strong>.bbsflmt</strong> 按钮下载预设 — 不要直接从 GitHub 复制原始 JSON 文件。',
      'issues.import.link': '查看 GitHub Issue #14 \u2192',
      'issues.p2s.title': 'P2S 过热问题 - 已应用临时修复',
      'issues.p2s.issue': '<strong>问题：</strong>P2S 打印机在打印玻璃化转变温度 > 50°C 的耗材时，可能因起始 G-code 问题而过热。',
      'issues.p2s.solution': '<strong>解决方案：</strong>我们已向玻璃化转变温度 > 50°C 的 P2S 预设添加冷却 G-code 命令作为临时修复，期待 Bambu Lab 官方修复此问题。',
      'issues.p2s.link': '查看 BambuStudio Issue #8801 →',
      'issues.p2s.credits': '感谢 alexbreinig 和 capsel22 发现了这个问题。',
      'issues.restart.title': '导入 BambuStudio 预设后需要重启软件',
      'issues.restart.issue': '<strong>问题：</strong>BambuStudio 在重启前可能无法正确应用新导入的耗材预设。未重启直接切片或打印可能会导致温度、流量或其他耗材设置错误。',
      'issues.restart.solution': '<strong>解决方案：</strong>导入 Polymaker 预设后，在开始切片或打印前请务必重启 BambuStudio。从本页面下载 BambuStudio 预设时，也会弹出警告提醒您。',
      'issues.aux.title': '部分喷嘴 / 挤出机选项缺少预设',
      'issues.aux.issue': '<strong>问题：</strong>提供多个挤出机/喷嘴选项的 Bambu Lab 打印机（例如多喷嘴的 X2D 和 H2 系列）会在同一个耗材预设中为每个选项分别存储一组数值——<code>Direct Drive Standard</code>、<code>Direct Drive High Flow</code>、<code>Bowden Standard</code> 和 <code>Bowden High Flow</code>。对于部分材料，我们只调校了主选项（通常是 <code>Direct Drive Standard</code>），因此其他喷嘴选项（包括辅助的 Bowden 喷嘴）为空，没有调校好的数值。',
      'issues.restart.link': '查看 BambuStudio Issue #10583 \u2192',

      // Footer
      'footer.links': '链接',
      'footer.social': '社交平台',
      'footer.readme': '更多信息请查阅',
      'footer.readme.link': 'README',

      // Language switcher
      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      // Missing value fallbacks
      'value.unknown': '未知',
      'value.unknown.filament': '未知耗材',
      'value.none': '-',

      // Download button titles
      'title.download.json': '下载预设文件',
      'title.download.bundle': '下载 BambuStudio 打包文件',

      // Filename defaults
      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    de: {
      // Hero
      'hero.logo.alt': 'Polymaker',
      'hero.title': 'Filamentprofile',
      'hero.desc': 'Wählen Sie Ihren Slicer aus, um Polymaker-Druckprofile und Filamentprofile für Bambu Studio, OrcaSlicer, ElegooSlicer und PrusaSlicer anzuzeigen und herunterzuladen',
      'hero.howto': 'Wie funktioniert es?',
      'product.htPlaPro.title': 'Wir stellen vor: Polymaker™ HT-PLA Pro',
      'product.htPlaPro.tagline': 'Hitzebeständig. Schlagfest. Trotzdem PLA.',
      'product.htPlaPro.cta': 'Mehr erfahren',

      // LayerHub banner
      'banner.title': 'Offizielle Presets + globale Creator',
      'banner.title.line2': 'Alles auf LayerHub',
      'banner.subtitle': 'Sie finden das gewünschte Filamentprofil nicht?<br>LayerHub ist eine Community-Plattform, auf der Sie offizielle Empfehlungen und von Creatorn weltweit geteilte Presets entdecken – und eigene teilen können.',
      'banner.submit': 'Jetzt entdecken',

      // Filters
      'filter.slicer.label': 'Slicer auswählen',
      'filter.slicer.placeholder': 'Slicer auswählen',
      'filter.slicer.notice': 'Each preset we provide is tuned for a specific combination of material, printer model, and slicer. If a preset is unavailable for your slicer but available for another, you can adapt it manually.',
      // TODO(i18n): English placeholders, pending native-speaker review
      'filter.slicer.guide': 'Open conversion guide',
      'filter.series.label': 'Serie',
      'filter.brand.label': 'Druckermarke',
      'filter.model.label': 'Druckermodell',
      'filter.all': 'Alle',
      'filter.all.series': 'Alle Serien',
      'filter.all.brands': 'Alle Marken',
      'filter.all.models': 'Alle Modelle',
      'filter.strict': 'Strikter Modus: Nur Profile anzeigen, die speziell für diesen Drucker erstellt wurden',

      // List / table
      'list.title': 'Profile',
      'list.loading': 'Wird geladen…',
      'list.count': '{n} Profile in {m} Materialien.',
      'list.failed': 'Laden fehlgeschlagen: {msg}',
      'table.material': 'Material',
      'table.brand': 'Druckermarke',
      'table.printer': 'Drucker',
      'table.compatible': 'Kompatible Drucker',
      'table.modified': 'Zuletzt geändert',
      'table.action': 'Download-Aktion',

      // Buttons
      'btn.download.selected': 'Auswahl herunterladen',
      'btn.download.selected.loading': 'Wird geladen...',
      'btn.download.bundle': 'Paket herunterladen (.bbsflmt)',
      'btn.download.bundle.loading': 'Wird geladen...',

      // Folder row
      'folder.presets': '{n} Profile',
      'folder.expand': 'Zum Aufklappen klicken',

      // Alerts / errors
      'alert.no.bambu': 'Keine BambuStudio-Profile zum Herunterladen verfügbar. Bitte stellen Sie sicher, dass BambuStudio als Slicer ausgewählt ist.',
      'alert.no.presets': 'Keine Profile verfügbar',
      'alert.load.failed': 'Die Profildaten konnten nicht geladen werden. Bitte überprüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
      'alert.error.loading': 'Fehler beim Laden der Profile: {msg}',
      'alert.invalid.url': 'Ungültige Profil-URL',
      'alert.error.preset': 'Fehler beim Laden des Profils: {msg}. Bitte versuchen Sie es erneut.',
      'alert.error.download': 'Fehler beim Herunterladen des Profils: {msg}',

      // Duplicate modal
      'dup.title': '⚠️ Doppelte Dateien erkannt',
      'dup.intro': 'Mehrere Profile erzeugen denselben Dateinamen. Bitte wählen Sie für jedes Duplikat das Profil aus, das beibehalten werden soll:',
      'dup.for.printer': 'Für Drucker: {name}',
      'dup.use.profile': 'Profil {name} verwenden',
      'dup.compatible': 'Kompatibel mit: {list}',
      'dup.cancel': 'Abbrechen',
      'dup.confirm': 'Export bestätigen',

      // BambuStudio Restart Warning Modal
      'modal.restart.title': '⚠️ Neustart von BambuStudio erforderlich',
      'modal.restart.message': '<strong>Wichtig:</strong> Nach dem Importieren von Profilen in BambuStudio <strong>müssen Sie den Slicer neu starten</strong>, bevor Sie slicen und drucken. Ohne Neustart werden möglicherweise falsche Einstellungen angewendet.',
      'modal.restart.link': 'GitHub Issue #10583 anzeigen →',
      'modal.restart.cancel': 'Abbrechen',
      'modal.restart.confirm': 'Download fortsetzen',
      'modal.missingvariant.title': '⚠️ Für einige Düsenoptionen ist kein Profil vorhanden',
      'modal.missingvariant.intro': 'Einige ausgewählte Profile enthalten nicht alle Düsen-/Extruderoptionen für diesen Drucker. Für folgende Varianten haben wir keine Profile erstellt:',
      'modal.missingvariant.note': 'Sie können sie trotzdem herunterladen — diese Düsenoptionen haben einfach keine abgestimmten Werte.',
      'modal.missingvariant.ack': 'Download fortsetzen',

      // TODO(i18n): English placeholders, pending native-speaker review
      'modal.convert.title': 'How to Import Bambu Studio Presets into Orca Slicer',
      'modal.convert.warning': 'WARNING: Polymaker does not officially support manual preset conversion. Conversion can remove settings, assign incorrect values, or cause other parameter errors. These errors can cause unpredictable printing results. Review all imported parameters and run a test print before you use the converted preset.',
      'modal.convert.intro': "This guide explains how to import print profiles from Bambu Studio, or another printer brand's slicer, into Orca Slicer.",
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">Select Printer and Filament</h3><p>In Bambu Studio, first make sure you have correctly selected the <b>Printer</b> and <b>Filament</b> you want to export, and have applied the parameter configurations you wish to export.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Printer and filament selection in Bambu Studio" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save Project As 3MF File</h3><p>Once configured, click on the File menu and select <b>Save Project As</b> to save the current project as a <code>.3mf</code> file.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Save Project As command in Bambu Studio" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Open Project in Orca Slicer</h3><p>Open Orca Slicer, click <b>Open Project</b> in the File menu, or drag the saved <code>.3mf</code> file into the Orca Slicer window.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Open Project command in Orca Slicer" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Review Import Errors</h3><p>Orca Slicer can show errors for unsupported parameters while it opens the file. Review each message, then confirm or close it to continue.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Unsupported parameter message in Orca Slicer" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Edit Filament</h3><p>After the project loads, find the imported filament and process settings in the left panel. Click the <b>Edit</b> button next to the filament. Check the parameters, then click the <b>Save</b> icon.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Edit filament settings in Orca Slicer" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save as User Preset</h3><p>In the save dialog, select <b>User preset</b>, then confirm the save. Orca Slicer will store the configuration as a custom preset.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Save as User preset option in Orca Slicer" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Check Correctness</h3><p>Check the imported process and filament parameters, including layer height, extruder temperature, bed temperature, and speed. Compare them with the original Bambu Studio settings before you print.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Imported preset parameters in Orca Slicer" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': 'After you save the custom preset, you can select it directly from the Orca Slicer preset menu.',

      // Install modal
      'modal.install.title': '📦 Manuelle Installation',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': 'Methode 1: Paketmethode (empfohlen)',
      'modal.bambu.method1.steps': [
        'Laden Sie die Profildatei <strong>.bbsflmt</strong> (oder das Paket als ZIP) von der <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">Download-Seite</a> herunter.',
        'Wenn es sich um eine ZIP-Datei handelt, entpacken Sie sie, um die .bbsflmt-Datei(en) zu extrahieren.',
        'Öffnen Sie Bambu Studio.',
        'Navigieren Sie zu <strong>File</strong> → <strong>Import</strong> → <strong>Import Preset...</strong>.',
        'Wählen Sie die <strong>.bbsflmt</strong>-Datei(en) aus.',
        'Klicken Sie in der Filamentliste des Projekts auf ein Material und wählen Sie das importierte benutzerdefinierte Profil aus. Das Profil erscheint anschließend in der Profilliste.'
      ],
      'modal.bambu.method1.note': '<strong>Hinweis:</strong> .bbsflmt-Pakete sind nur für BambuStudio verfügbar. Die Schaltfläche für den Paket-Download erscheint, wenn BambuStudio-Profile ausgewählt sind.',
      'modal.bambu.method2.title': 'Methode 2: Einzeldateimethode',
      'modal.bambu.method2.steps': [
        'Laden Sie die JSON-Profil-Datei (oder das Einzeldatei-ZIP) von der <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">Download-Seite</a> herunter.',
        'Öffnen Sie Bambu Studio.',
        'Navigieren Sie zu <strong>File</strong> → <strong>Import</strong> → <strong>Import Preset...</strong>.',
        'Wählen Sie eine JSON- oder ZIP-Datei aus.',
        'Klicken Sie in der Filamentliste des Projekts auf ein Material und wählen Sie das importierte benutzerdefinierte Profil aus. Das Profil erscheint anschließend in der Profilliste.'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        'Laden Sie das Profil als <strong>JSON</strong> oder <strong>Einzeldatei-ZIP</strong> von der <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">Download-Seite</a> herunter.',
        'Öffnen Sie OrcaSlicer oder ElegooSlicer.',
        'Navigieren Sie zu <strong>File</strong> → <strong>Import</strong>:<ul><li>Für eine <strong>JSON</strong>-Datei: Wählen Sie <strong>Import Configs...</strong> (OrcaSlicer) oder <strong>Import Preset...</strong> (ElegooSlicer) und anschließend die JSON-Datei aus.</li><li>Für eine <strong>ZIP</strong>-Datei: Wählen Sie <strong>Import Zip Archive...</strong> (oder die entsprechende Option, z. B. "Import Zip Archive…" in ElegooSlicer) und anschließend die ZIP-Datei aus (Entpacken ist nicht erforderlich).</li></ul>',
        'Das Profil erscheint in Ihrer Profilliste.'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        'Laden Sie das Profil als <strong>INI</strong>-Datei von der <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">Download-Seite</a> herunter.',
        'Öffnen Sie PrusaSlicer.',
        'Navigieren Sie zu <strong>File</strong> → <strong>Import</strong> → <strong>Import Config...</strong> und wählen Sie anschließend die INI-Datei aus.',
        'Das Filamentprofil erscheint in Ihrer Profilliste.'
      ],

      // Known Issues
      'issues.title': 'Bekannte Probleme',
      // TODO(i18n): English placeholders, pending native-speaker review
      'issues.resolved.title': 'Resolved Issues',
      'issues.import.title': 'Fehlerhafte Zuordnung beim Import von BambuStudio-Profilen - behoben',
      'issues.import.issue': '<strong>Problem:</strong> BambuStudio ordnet Filamentprofile Druckern zu, indem geprüft wird, ob der vollständige Name des Druckerprofils (z. B. "Bambu Lab X1 Carbon 0.4 nozzle") im Feld <code>name</code> des Profils enthalten ist. Die Polymaker-Quelldateien verwenden die Abkürzung <code>@BBL X1</code>, sodass die Teilzeichenfolgenprüfung fehlschlägt und Temperatur / Typ des AMS-Slots beim Zuweisen des importierten Filaments nicht ausgefüllt werden.',
      'issues.import.solution': '<strong>Lösung:</strong> Diese Website teilt BambuStudio-Downloads nun automatisch in druckerspezifische Dateien auf und schreibt das Feld <code>name</code> so um, dass es den vollständigen Namen des Druckerprofils enthält. Laden Sie Profile über die Schaltflächen <strong>JSON</strong> oder <strong>.bbsflmt</strong> auf dieser Seite herunter — kopieren Sie keine rohen JSON-Dateien direkt von GitHub.',
      'issues.import.link': 'GitHub Issue #14 anzeigen →',
      'issues.p2s.title': 'Überhitzungsproblem beim P2S - vorläufige Lösung angewendet',
      'issues.p2s.issue': '<strong>Problem:</strong> Der P2S-Drucker kann beim Drucken von Materialien mit einer Glasübergangstemperatur > 50°C aufgrund von Problemen mit dem Start-G-code überhitzen.',
      'issues.p2s.solution': '<strong>Lösung:</strong> Wir haben eine vorläufige Lösung implementiert, indem wir P2S-Profilen für Materialien mit einer Glasübergangstemperatur > 50°C G-code-Befehle zur Kühlung hinzugefügt haben. Dies ist eine Übergangslösung, bis Bambu Lab das Problem behebt.',
      'issues.p2s.link': 'BambuStudio Issue #8801 anzeigen →',
      'issues.p2s.credits': 'Vielen Dank an alexbreinig und capsel22 für die Identifizierung dieses Problems.',
      'issues.restart.title': 'Neustart von BambuStudio nach dem Import erforderlich',
      'issues.restart.issue': '<strong>Problem:</strong> BambuStudio wendet neu importierte Filamentprofile möglicherweise erst nach einem Neustart der Anwendung korrekt an. Beim Slicen oder Drucken ohne Neustart werden unter Umständen falsche Werte für Temperatur, Flussrate oder andere Filamenteinstellungen verwendet.',
      'issues.restart.solution': '<strong>Lösung:</strong> Starten Sie BambuStudio nach dem Import von Polymaker-Profilen immer neu, bevor Sie mit dem Slicen oder Drucken beginnen. Ein Warnhinweis erinnert Sie auch daran, wenn Sie BambuStudio-Profile von dieser Seite herunterladen.',
      'issues.restart.link': 'BambuStudio Issue #10583 anzeigen →',
      'issues.aux.title': 'Fehlende Profile für einige Düsen / Extruderoptionen',
      'issues.aux.issue': '<strong>Problem:</strong> Bambu Lab-Drucker mit mehr als einer Extruder-/Düsenoption (z. B. der X2D mit mehreren Düsen und die H2-Serie) speichern für jede Option einen eigenen Wertesatz — <code>Direct Drive Standard</code>, <code>Direct Drive High Flow</code>, <code>Bowden Standard</code> und <code>Bowden High Flow</code> — innerhalb eines einzelnen Filamentprofils. Bei einigen Materialien haben wir nur die Hauptoption (in der Regel <code>Direct Drive Standard</code>) abgestimmt. Daher bleiben die anderen Düsenoptionen einschließlich der Hilfsdüse (Bowden) leer und enthalten keine abgestimmten Werte.',

      // Footer
      'footer.links': 'Links',
      'footer.social': 'Soziale Netzwerke',
      'footer.readme': 'Weitere Informationen finden Sie in der',
      'footer.readme.link': 'README',

      // Language switcher
      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      // Missing value fallbacks
      'value.unknown': 'Unbekannt',
      'value.unknown.filament': 'Unbekanntes Filament',
      'value.none': '-',

      // Download button titles
      'title.download.json': 'Profildatei herunterladen',
      'title.download.bundle': 'Als BambuStudio-Paket herunterladen',

      // Filename defaults
      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    it: {
      'hero.logo.alt': 'Polymaker',
      'hero.title': 'Preset per filamenti',
      'hero.desc': 'Seleziona il tuo slicer per visualizzare e scaricare i profili di stampa e i preset per filamenti Polymaker per Bambu Studio, OrcaSlicer, ElegooSlicer e PrusaSlicer',
      'hero.howto': 'Come si usa?',
      'product.htPlaPro.title': 'Presentiamo Polymaker™ HT-PLA Pro',
      'product.htPlaPro.tagline': 'Resistente al calore. Resistente agli urti. Sempre PLA.',
      'product.htPlaPro.cta': 'Scopri di più',

      // LayerHub banner
      'banner.title': 'Preset ufficiali + creator globali',
      'banner.title.line2': 'Tutto su LayerHub',
      'banner.subtitle': 'Non trovi il preset di filamento che ti interessa?<br>LayerHub è una piattaforma community dove puoi scoprire selezioni ufficiali e preset condivisi da creator di tutto il mondo — e condividere i tuoi.',
      'banner.submit': 'Esplora ora',

      'filter.slicer.label': 'Seleziona il tuo slicer',
      'filter.slicer.placeholder': 'Seleziona slicer',
      'filter.slicer.notice': 'Each preset we provide is tuned for a specific combination of material, printer model, and slicer. If a preset is unavailable for your slicer but available for another, you can adapt it manually.',
      // TODO(i18n): English placeholders, pending native-speaker review
      'filter.slicer.guide': 'Open conversion guide',
      'filter.series.label': 'Serie',
      'filter.brand.label': 'Marca della stampante',
      'filter.model.label': 'Modello della stampante',
      'filter.all': 'Tutti',
      'filter.all.series': 'Tutte le serie',
      'filter.all.brands': 'Tutte le marche',
      'filter.all.models': 'Tutti i modelli',
      'filter.strict': 'Modalità rigorosa: mostra solo i preset creati specificamente per questa stampante',

      'list.title': 'Preset',
      'list.loading': 'Caricamento\u2026',
      'list.count': '{n} preset per {m} materiali.',
      'list.failed': 'Caricamento non riuscito: {msg}',
      'table.material': 'Materiale',
      'table.brand': 'Marca della stampante',
      'table.printer': 'Stampante',
      'table.compatible': 'Stampanti compatibili',
      'table.modified': 'Ultima modifica',
      'table.action': 'Azione di download',

      'btn.download.selected': 'Scarica selezionati',
      'btn.download.selected.loading': 'Caricamento...',
      'btn.download.bundle': 'Scarica pacchetto (.bbsflmt)',
      'btn.download.bundle.loading': 'Caricamento...',

      'folder.presets': '{n} preset',
      'folder.expand': 'Fai clic per espandere',

      'alert.no.bambu': 'Nessun preset BambuStudio disponibile per il download. Assicurati di aver selezionato BambuStudio come slicer.',
      'alert.no.presets': 'Nessun preset disponibile',
      'alert.load.failed': 'Impossibile caricare i dati dei preset. Controlla la connessione e riprova.',
      'alert.error.loading': 'Errore durante il caricamento dei preset: {msg}',
      'alert.invalid.url': 'URL del preset non valido',
      'alert.error.preset': 'Errore durante il caricamento del preset: {msg}. Riprova.',
      'alert.error.download': 'Errore durante il download del preset: {msg}',

      'dup.title': '\u26a0\ufe0f Rilevati file duplicati',
      'dup.intro': 'Più preset generano lo stesso nome file. Seleziona il preset da mantenere per ogni duplicato:',
      'dup.for.printer': 'Per la stampante: {name}',
      'dup.use.profile': 'Usa il profilo {name}',
      'dup.compatible': 'Compatibile con: {list}',
      'dup.cancel': 'Annulla',
      'dup.confirm': 'Conferma esportazione',

      'modal.restart.title': '\u26a0\ufe0f Riavvio di BambuStudio necessario',
      'modal.restart.message': '<strong>Importante:</strong> dopo aver importato i preset in BambuStudio, <strong>devi riavviare lo slicer</strong> prima di eseguire lo slicing e la stampa. Se non lo riavvii, potrebbero essere applicate impostazioni errate.',
      'modal.restart.link': 'Visualizza GitHub Issue #10583 \u2192',
      'modal.restart.cancel': 'Annulla',
      'modal.restart.confirm': 'Continua il download',
      'modal.missingvariant.title': '⚠️ Alcune opzioni dell’ugello non hanno un preset',
      'modal.missingvariant.intro': 'Alcuni preset selezionati non includono tutte le opzioni di ugello/estrusore per questa stampante. Non abbiamo creato preset per queste varianti:',
      'modal.missingvariant.note': 'Puoi comunque scaricare — queste opzioni dell’ugello semplicemente non avranno valori ottimizzati.',
      'modal.missingvariant.ack': 'Continua il download',

      // TODO(i18n): English placeholders, pending native-speaker review
      'modal.convert.title': 'How to Import Bambu Studio Presets into Orca Slicer',
      'modal.convert.warning': 'WARNING: Polymaker does not officially support manual preset conversion. Conversion can remove settings, assign incorrect values, or cause other parameter errors. These errors can cause unpredictable printing results. Review all imported parameters and run a test print before you use the converted preset.',
      'modal.convert.intro': "This guide explains how to import print profiles from Bambu Studio, or another printer brand's slicer, into Orca Slicer.",
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">Select Printer and Filament</h3><p>In Bambu Studio, first make sure you have correctly selected the <b>Printer</b> and <b>Filament</b> you want to export, and have applied the parameter configurations you wish to export.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Printer and filament selection in Bambu Studio" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save Project As 3MF File</h3><p>Once configured, click on the File menu and select <b>Save Project As</b> to save the current project as a <code>.3mf</code> file.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Save Project As command in Bambu Studio" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Open Project in Orca Slicer</h3><p>Open Orca Slicer, click <b>Open Project</b> in the File menu, or drag the saved <code>.3mf</code> file into the Orca Slicer window.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Open Project command in Orca Slicer" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Review Import Errors</h3><p>Orca Slicer can show errors for unsupported parameters while it opens the file. Review each message, then confirm or close it to continue.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Unsupported parameter message in Orca Slicer" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Edit Filament</h3><p>After the project loads, find the imported filament and process settings in the left panel. Click the <b>Edit</b> button next to the filament. Check the parameters, then click the <b>Save</b> icon.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Edit filament settings in Orca Slicer" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save as User Preset</h3><p>In the save dialog, select <b>User preset</b>, then confirm the save. Orca Slicer will store the configuration as a custom preset.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Save as User preset option in Orca Slicer" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Check Correctness</h3><p>Check the imported process and filament parameters, including layer height, extruder temperature, bed temperature, and speed. Compare them with the original Bambu Studio settings before you print.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Imported preset parameters in Orca Slicer" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': 'After you save the custom preset, you can select it directly from the Orca Slicer preset menu.',

      'modal.install.title': '\ud83d\udce6 Installazione manuale',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': 'Metodo 1: metodo con pacchetto (consigliato)',
      'modal.bambu.method1.steps': [
        'Scarica il file del preset <strong>.bbsflmt</strong> (o il pacchetto ZIP) dalla <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">pagina di download</a>.',
        'Se è un file ZIP, decomprimilo per estrarre i file .bbsflmt.',
        'Apri Bambu Studio.',
        'Vai a <strong>File</strong> \u2192 <strong>Importa</strong> \u2192 <strong>Importa preset...</strong>.',
        'Seleziona i file <strong>.bbsflmt</strong>.',
        'Fai clic su un materiale nell’elenco dei consumabili del progetto, seleziona il preset personalizzato importato e il preset comparirà nell’elenco dei preset.'
      ],
      'modal.bambu.method1.note': '<strong>Nota:</strong> i pacchetti .bbsflmt sono disponibili solo per BambuStudio. Il pulsante per scaricare il pacchetto compare quando sono selezionati preset BambuStudio.',
      'modal.bambu.method2.title': 'Metodo 2: metodo con file singolo',
      'modal.bambu.method2.steps': [
        'Scarica il file JSON del preset (o lo ZIP con un singolo file) dalla <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">pagina di download</a>.',
        'Apri Bambu Studio.',
        'Vai a <strong>File</strong> \u2192 <strong>Importa</strong> \u2192 <strong>Importa preset...</strong>.',
        'Seleziona un file JSON o ZIP.',
        'Fai clic su un materiale nell’elenco dei consumabili del progetto, seleziona il preset personalizzato importato e il preset comparirà nell’elenco dei preset.'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        'Scarica il preset come <strong>JSON</strong> o <strong>ZIP con un singolo file</strong> dalla <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">pagina di download</a>.',
        'Apri OrcaSlicer o ElegooSlicer.',
        'Vai a <strong>File</strong> \u2192 <strong>Importa</strong>:<ul><li>Per un file <strong>JSON</strong>: scegli <strong>Importa configurazioni...</strong> (OrcaSlicer) o <strong>Importa preset...</strong> (ElegooSlicer), quindi seleziona il file JSON.</li><li>Per un file <strong>ZIP</strong>: scegli <strong>Importa archivio ZIP...</strong> (o l’opzione equivalente, ad es. "Importa archivio ZIP\u2026" in ElegooSlicer), quindi seleziona il file ZIP (non è necessario decomprimerlo).</li></ul>',
        'Il preset comparirà nell’elenco dei preset.'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        'Scarica il preset come file <strong>INI</strong> dalla <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">pagina di download</a>.',
        'Apri PrusaSlicer.',
        'Vai a <strong>File</strong> \u2192 <strong>Importa</strong> \u2192 <strong>Importa configurazione...</strong>, quindi seleziona il file INI.',
        'Il preset del filamento comparirà nell’elenco dei preset.'
      ],

      'issues.title': 'Problemi noti',
      // TODO(i18n): English placeholders, pending native-speaker review
      'issues.resolved.title': 'Resolved Issues',
      'issues.import.title': 'Mancata corrispondenza nell’importazione dei preset BambuStudio - Risolto',
      'issues.import.issue': '<strong>Problema:</strong> BambuStudio associa i preset dei filamenti alle stampanti verificando se il nome completo del preset della stampante (ad es. "Bambu Lab X1 Carbon 0.4 nozzle") compare nel campo <code>name</code> del preset. I file sorgente Polymaker usano l’abbreviazione <code>@BBL X1</code>, quindi il controllo della sottostringa non riesce e la temperatura / il tipo dello slot AMS non vengono compilati quando si assegna il filamento importato.',
      'issues.import.solution': '<strong>Soluzione:</strong> questo sito ora suddivide automaticamente i download BambuStudio in file per singola stampante e riscrive il campo <code>name</code> in modo che contenga il nome completo del preset della stampante. Scarica i preset usando i pulsanti <strong>JSON</strong> o <strong>.bbsflmt</strong> di questa pagina — non copiare i file JSON originali direttamente da GitHub.',
      'issues.import.link': 'Visualizza GitHub Issue #14 \u2192',
      'issues.p2s.title': 'Problema di surriscaldamento di P2S - Applicata una correzione temporanea',
      'issues.p2s.issue': '<strong>Problema:</strong> la stampante P2S potrebbe surriscaldarsi durante la stampa di materiali con temperatura di transizione vetrosa > 50\u00b0C a causa di problemi nel G-code di avvio.',
      'issues.p2s.solution': '<strong>Soluzione:</strong> abbiamo implementato una correzione temporanea aggiungendo comandi G-code di raffreddamento ai preset P2S con temperatura di transizione vetrosa > 50\u00b0C. Si tratta di una soluzione provvisoria in attesa che Bambu Lab risolva il problema.',
      'issues.p2s.link': 'Visualizza BambuStudio Issue #8801 \u2192',
      'issues.p2s.credits': 'Grazie ad alexbreinig e capsel22 per aver individuato questo problema.',
      'issues.restart.title': 'Riavvio di BambuStudio necessario dopo l’importazione',
      'issues.restart.issue': '<strong>Problema:</strong> BambuStudio potrebbe non applicare correttamente i preset dei filamenti appena importati finché l’applicazione non viene riavviata. Eseguire lo slicing o la stampa senza riavviare potrebbe utilizzare impostazioni errate di temperatura, portata o altri parametri del filamento.',
      'issues.restart.solution': '<strong>Soluzione:</strong> riavvia sempre BambuStudio dopo aver importato i preset Polymaker, prima di iniziare lo slicing o la stampa. Un avviso te lo ricorderà anche quando scarichi i preset BambuStudio da questa pagina.',
      'issues.restart.link': 'Visualizza BambuStudio Issue #10583 \u2192',
      'issues.aux.title': 'Preset mancanti per alcune opzioni di ugello / estrusore',
      'issues.aux.issue': '<strong>Problema:</strong> le stampanti Bambu Lab che offrono più opzioni di estrusore/ugello (come la X2D a più ugelli e la serie H2) memorizzano un gruppo di valori separato per ogni opzione — <code>Direct Drive Standard</code>, <code>Direct Drive High Flow</code>, <code>Bowden Standard</code> e <code>Bowden High Flow</code> — all’interno di un singolo preset del filamento. Per alcuni materiali abbiamo ottimizzato solo l’opzione principale (in genere <code>Direct Drive Standard</code>), quindi le altre opzioni dell’ugello, incluso l’ugello ausiliario (Bowden), restano vuote e non hanno valori ottimizzati.',

      'footer.links': 'Link',
      'footer.social': 'Account social',
      'footer.readme': 'Per maggiori informazioni, consulta il',
      'footer.readme.link': 'README',

      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      'value.unknown': 'Sconosciuto',
      'value.unknown.filament': 'Filamento sconosciuto',
      'value.none': '-',

      'title.download.json': 'Scarica il file del preset',
      'title.download.bundle': 'Scarica come pacchetto BambuStudio',

      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    fr: {
      'hero.logo.alt': 'Polymaker',
      'hero.title': 'Profils d\'impression',
      'hero.desc': 'Sélectionnez votre slicer pour consulter et télécharger les profils d’impression et les préréglages de filament Polymaker pour Bambu Studio, OrcaSlicer, ElegooSlicer et PrusaSlicer',
      'hero.howto': 'Comment les utiliser ?',
      'product.htPlaPro.title': 'Découvrez Polymaker™ HT-PLA Pro',
      'product.htPlaPro.tagline': 'Résistant à la chaleur. Résistant aux chocs. Toujours du PLA.',
      'product.htPlaPro.cta': 'En savoir plus',

      // LayerHub banner
      'banner.title': 'Presets officiels + créateurs du monde',
      'banner.title.line2': 'Tout sur LayerHub',
      'banner.subtitle': 'Vous ne trouvez pas le preset de filament qui vous intéresse ?<br>LayerHub est une plateforme communautaire où vous pouvez découvrir des sélections officielles et des presets partagés par des créateurs du monde entier — et partager les vôtres.',
      'banner.submit': 'Explorer maintenant',

      'filter.slicer.label': 'Sélectionnez votre slicer',
      'filter.slicer.placeholder': 'Sélectionner un slicer',
      'filter.slicer.notice': 'Each preset we provide is tuned for a specific combination of material, printer model, and slicer. If a preset is unavailable for your slicer but available for another, you can adapt it manually.',
      // TODO(i18n): English placeholders, pending native-speaker review
      'filter.slicer.guide': 'Open conversion guide',
      'filter.series.label': 'Gamme',
      'filter.brand.label': 'Marque de l’imprimante',
      'filter.model.label': 'Modèle de l’imprimante',
      'filter.all': 'Tous',
      'filter.all.series': 'Toutes les gammes',
      'filter.all.brands': 'Toutes les marques',
      'filter.all.models': 'Tous les modèles',
      'filter.strict': 'Mode strict : afficher uniquement les préréglages conçus spécifiquement pour cette imprimante',

      'list.title': 'Préréglages',
      'list.loading': 'Chargement\u2026',
      'list.count': '{n} préréglages pour {m} matériaux.',
      'list.failed': 'Échec du chargement : {msg}',
      'table.material': 'Matériau',
      'table.brand': 'Marque de l’imprimante',
      'table.printer': 'Imprimante',
      'table.compatible': 'Imprimantes compatibles',
      'table.modified': 'Dernière modification',
      'table.action': 'Action de téléchargement',

      'btn.download.selected': 'Télécharger la sélection',
      'btn.download.selected.loading': 'Chargement...',
      'btn.download.bundle': 'Télécharger le lot (.bbsflmt)',
      'btn.download.bundle.loading': 'Chargement...',

      'folder.presets': '{n} préréglages',
      'folder.expand': 'Cliquer pour développer',

      'alert.no.bambu': 'Aucun préréglage BambuStudio n’est disponible au téléchargement. Vérifiez que BambuStudio est sélectionné comme logiciel de tranchage.',
      'alert.no.presets': 'Aucun préréglage fourni',
      'alert.load.failed': 'Échec du chargement des données de préréglage. Vérifiez votre connexion et réessayez.',
      'alert.error.loading': 'Erreur lors du chargement des préréglages : {msg}',
      'alert.invalid.url': 'URL du préréglage non valide',
      'alert.error.preset': 'Erreur lors du chargement du préréglage : {msg}. Veuillez réessayer.',
      'alert.error.download': 'Erreur lors du téléchargement du préréglage : {msg}',

      'dup.title': '⚠️ Fichiers doublons détectés',
      'dup.intro': 'Plusieurs préréglages génèrent le même nom de fichier. Sélectionnez le préréglage à conserver pour chaque doublon :',
      'dup.for.printer': 'Pour l’imprimante : {name}',
      'dup.use.profile': 'Utiliser le profil {name}',
      'dup.compatible': 'Compatible avec : {list}',
      'dup.cancel': 'Annuler',
      'dup.confirm': 'Confirmer l’exportation',

      'modal.restart.title': '⚠️ Redémarrage de BambuStudio requis',
      'modal.restart.message': '<strong>Important :</strong> après avoir importé les préréglages dans BambuStudio, vous <strong>devez redémarrer le logiciel</strong> avant de trancher et d’imprimer. Sans redémarrage, des paramètres incorrects risquent d’être appliqués.',
      'modal.restart.link': 'Voir le ticket GitHub #10583 →',
      'modal.restart.cancel': 'Annuler',
      'modal.restart.confirm': 'Continuer le téléchargement',
      'modal.missingvariant.title': '⚠️ Certaines options de buse n’ont pas de préréglage',
      'modal.missingvariant.intro': 'Certains préréglages sélectionnés ne comprennent pas toutes les options de buse ou d’extrudeur de cette imprimante. Nous n’avons pas créé de préréglages pour les variantes suivantes :',
      'modal.missingvariant.note': 'Vous pouvez tout de même les télécharger — ces options de buse n’auront simplement pas de valeurs optimisées.',
      'modal.missingvariant.ack': 'Continuer le téléchargement',

      // TODO(i18n): English placeholders, pending native-speaker review
      'modal.convert.title': 'How to Import Bambu Studio Presets into Orca Slicer',
      'modal.convert.warning': 'WARNING: Polymaker does not officially support manual preset conversion. Conversion can remove settings, assign incorrect values, or cause other parameter errors. These errors can cause unpredictable printing results. Review all imported parameters and run a test print before you use the converted preset.',
      'modal.convert.intro': "This guide explains how to import print profiles from Bambu Studio, or another printer brand's slicer, into Orca Slicer.",
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">Select Printer and Filament</h3><p>In Bambu Studio, first make sure you have correctly selected the <b>Printer</b> and <b>Filament</b> you want to export, and have applied the parameter configurations you wish to export.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Printer and filament selection in Bambu Studio" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save Project As 3MF File</h3><p>Once configured, click on the File menu and select <b>Save Project As</b> to save the current project as a <code>.3mf</code> file.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Save Project As command in Bambu Studio" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Open Project in Orca Slicer</h3><p>Open Orca Slicer, click <b>Open Project</b> in the File menu, or drag the saved <code>.3mf</code> file into the Orca Slicer window.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Open Project command in Orca Slicer" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Review Import Errors</h3><p>Orca Slicer can show errors for unsupported parameters while it opens the file. Review each message, then confirm or close it to continue.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Unsupported parameter message in Orca Slicer" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Edit Filament</h3><p>After the project loads, find the imported filament and process settings in the left panel. Click the <b>Edit</b> button next to the filament. Check the parameters, then click the <b>Save</b> icon.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Edit filament settings in Orca Slicer" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save as User Preset</h3><p>In the save dialog, select <b>User preset</b>, then confirm the save. Orca Slicer will store the configuration as a custom preset.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Save as User preset option in Orca Slicer" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Check Correctness</h3><p>Check the imported process and filament parameters, including layer height, extruder temperature, bed temperature, and speed. Compare them with the original Bambu Studio settings before you print.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Imported preset parameters in Orca Slicer" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': 'After you save the custom preset, you can select it directly from the Orca Slicer preset menu.',

      'modal.install.title': '📦 Installation manuelle',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': 'Méthode 1 : lot (recommandée)',
      'modal.bambu.method1.steps': [
        'Téléchargez le fichier de préréglage <strong>.bbsflmt</strong> (ou le lot ZIP) depuis la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">page de téléchargement</a>.',
        'S’il s’agit d’un fichier ZIP, décompressez-le pour extraire le ou les fichiers .bbsflmt.',
        'Ouvrez Bambu Studio.',
        'Accédez à <strong>File</strong> → <strong>Import</strong> → <strong>Import Preset...</strong>.',
        'Sélectionnez le ou les fichiers <strong>.bbsflmt</strong>.',
        'Cliquez sur un matériau dans la liste des consommables du projet, sélectionnez le préréglage personnalisé importé : il apparaîtra dans la liste des préréglages.'
      ],
      'modal.bambu.method1.note': '<strong>Remarque :</strong> les lots .bbsflmt sont uniquement disponibles pour BambuStudio. Le bouton de téléchargement du lot apparaît lorsque des préréglages BambuStudio sont sélectionnés.',
      'modal.bambu.method2.title': 'Méthode 2 : fichier individuel',
      'modal.bambu.method2.steps': [
        'Téléchargez le fichier JSON du préréglage (ou le ZIP à fichier unique) depuis la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">page de téléchargement</a>.',
        'Ouvrez Bambu Studio.',
        'Accédez à <strong>File</strong> → <strong>Import</strong> → <strong>Import Preset...</strong>.',
        'Sélectionnez un fichier JSON ou ZIP.',
        'Cliquez sur un matériau dans la liste des consommables du projet, sélectionnez le préréglage personnalisé importé : il apparaîtra dans la liste des préréglages.'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        'Téléchargez le préréglage au format <strong>JSON</strong> ou <strong>ZIP à fichier unique</strong> depuis la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">page de téléchargement</a>.',
        'Ouvrez OrcaSlicer ou ElegooSlicer.',
        'Accédez à <strong>File</strong> → <strong>Import</strong> :<ul><li>Pour un fichier <strong>JSON</strong> : choisissez <strong>Import Configs...</strong> (OrcaSlicer) ou <strong>Import Preset...</strong> (ElegooSlicer), puis sélectionnez le fichier JSON.</li><li>Pour un fichier <strong>ZIP</strong> : choisissez <strong>Import Zip Archive...</strong> (ou l’équivalent, par exemple "Import Zip Archive\u2026" dans ElegooSlicer), puis sélectionnez le fichier ZIP (inutile de le décompresser).</li></ul>',
        'Le préréglage apparaîtra dans votre liste de préréglages.'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        'Téléchargez le préréglage sous forme de fichier <strong>INI</strong> depuis la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">page de téléchargement</a>.',
        'Ouvrez PrusaSlicer.',
        'Accédez à <strong>File</strong> → <strong>Import</strong> → <strong>Import Config...</strong>, puis sélectionnez le fichier INI.',
        'Le préréglage de filament apparaîtra dans votre liste de préréglages.'
      ],

      'issues.title': 'Problèmes connus',
      // TODO(i18n): English placeholders, pending native-speaker review
      'issues.resolved.title': 'Resolved Issues',
      'issues.import.title': 'Incompatibilité lors de l’importation d’un préréglage BambuStudio — corrigée',
      'issues.import.issue': '<strong>Problème :</strong> BambuStudio associe les préréglages de filament aux imprimantes en vérifiant si le nom complet du préréglage d’imprimante (par exemple "Bambu Lab X1 Carbon 0.4 nozzle") figure dans le champ <code>name</code> du préréglage. Les fichiers sources Polymaker utilisent l’abréviation <code>@BBL X1</code> : la recherche de sous-chaîne échoue donc, et la température ainsi que le type de l’emplacement AMS ne sont pas renseignés lors de l’affectation du filament importé.',
      'issues.import.solution': '<strong>Solution :</strong> ce site répartit désormais automatiquement les téléchargements BambuStudio dans des fichiers propres à chaque imprimante et réécrit le champ <code>name</code> pour y inclure le nom complet du préréglage d’imprimante. Téléchargez les préréglages à l’aide des boutons <strong>JSON</strong> ou <strong>.bbsflmt</strong> de cette page — ne copiez pas directement les fichiers JSON bruts depuis GitHub.',
      'issues.import.link': 'Voir le ticket GitHub #14 →',
      'issues.p2s.title': 'Surchauffe de la P2S — correctif temporaire appliqué',
      'issues.p2s.issue': '<strong>Problème :</strong> l’imprimante P2S peut surchauffer lors de l’impression de matériaux dont la température de transition vitreuse est > 50°C en raison de problèmes dans le G-code de démarrage.',
      'issues.p2s.solution': '<strong>Solution :</strong> nous avons appliqué un correctif temporaire en ajoutant des commandes G-code de refroidissement aux préréglages P2S dont la température de transition vitreuse est > 50°C. Il s’agit d’une solution de contournement temporaire, dans l’attente d’un correctif de Bambu Lab.',
      'issues.p2s.link': 'Voir le ticket BambuStudio #8801 →',
      'issues.p2s.credits': 'Merci à alexbreinig et capsel22 d’avoir identifié ce problème.',
      'issues.restart.title': 'Redémarrage de BambuStudio requis après l’importation',
      'issues.restart.issue': '<strong>Problème :</strong> BambuStudio peut ne pas appliquer correctement les préréglages de filament nouvellement importés tant que l’application n’a pas été redémarrée. Trancher ou imprimer sans redémarrer peut entraîner l’utilisation d’une température, d’un débit ou d’autres paramètres de filament incorrects.',
      'issues.restart.solution': '<strong>Solution :</strong> redémarrez toujours BambuStudio après avoir importé des préréglages Polymaker, avant de commencer le tranchage ou l’impression. Une fenêtre d’avertissement vous le rappellera également lorsque vous téléchargerez des préréglages BambuStudio depuis cette page.',
      'issues.restart.link': 'Voir le ticket BambuStudio #10583 →',
      'issues.aux.title': 'Préréglages manquants pour certaines options de buse ou d’extrudeur',
      'issues.aux.issue': '<strong>Problème :</strong> les imprimantes Bambu Lab proposant plusieurs options d’extrudeur ou de buse (comme la X2D à plusieurs buses et la série H2) enregistrent un ensemble distinct de valeurs pour chaque option — <code>Direct Drive Standard</code>, <code>Direct Drive High Flow</code>, <code>Bowden Standard</code> et <code>Bowden High Flow</code> — au sein d’un même préréglage de filament. Pour certains matériaux, nous n’avons optimisé que l’option principale (généralement <code>Direct Drive Standard</code>) ; les autres options de buse, y compris la buse auxiliaire (Bowden), restent donc vides et ne disposent d’aucune valeur optimisée.',

      'footer.links': 'Liens',
      'footer.social': 'Réseaux sociaux',
      'footer.readme': 'Pour plus d’informations, consultez le',
      'footer.readme.link': 'README',

      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      'value.unknown': 'Inconnu',
      'value.unknown.filament': 'Filament inconnu',
      'value.none': '-',

      'title.download.json': 'Télécharger le fichier de préréglage',
      'title.download.bundle': 'Télécharger sous forme de lot BambuStudio',

      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    es: {
      // Hero
      'hero.logo.alt': 'Polymaker',
      'hero.title': 'Preajustes de filamento',
      'hero.desc': 'Seleccione su laminador para ver y descargar perfiles de impresión y preajustes de filamento de Polymaker para Bambu Studio, OrcaSlicer, ElegooSlicer y PrusaSlicer',
      'hero.howto': '¿Cómo se usa?',
      'product.htPlaPro.title': 'Presentamos Polymaker™ HT-PLA Pro',
      'product.htPlaPro.tagline': 'Listo para el calor. Listo para los impactos. Y sigue siendo PLA.',
      'product.htPlaPro.cta': 'Más información',

      // LayerHub banner
      'banner.title': 'Presets oficiales + creadores globales',
      'banner.title.line2': 'Todo en LayerHub',
      'banner.subtitle': '¿No encuentras el preset de filamento que te interesa?<br>LayerHub es una plataforma comunitaria donde puedes descubrir selecciones oficiales y presets compartidos por creadores de todo el mundo, y compartir los tuyos.',
      'banner.submit': 'Explorar ahora',

      // Filters
      'filter.slicer.label': 'Seleccione su laminador',
      'filter.slicer.placeholder': 'Seleccionar laminador',
      'filter.slicer.notice': 'Each preset we provide is tuned for a specific combination of material, printer model, and slicer. If a preset is unavailable for your slicer but available for another, you can adapt it manually.',
      // TODO(i18n): English placeholders, pending native-speaker review
      'filter.slicer.guide': 'Open conversion guide',
      'filter.series.label': 'Serie',
      'filter.brand.label': 'Marca de la impresora',
      'filter.model.label': 'Modelo de la impresora',
      'filter.all': 'Todos',
      'filter.all.series': 'Todas las series',
      'filter.all.brands': 'Todas las marcas',
      'filter.all.models': 'Todos los modelos',
      'filter.strict': 'Modo estricto: mostrar solo los preajustes creados específicamente para esta impresora',

      // List / table
      'list.title': 'Preajustes',
      'list.loading': 'Cargando\u2026',
      'list.count': '{n} preajustes en {m} materiales.',
      'list.failed': 'Error al cargar: {msg}',
      'table.material': 'Material',
      'table.brand': 'Marca de la impresora',
      'table.printer': 'Impresora',
      'table.compatible': 'Impresoras compatibles',
      'table.modified': 'Última modificación',
      'table.action': 'Acción de descarga',

      // Buttons
      'btn.download.selected': 'Descargar seleccionados',
      'btn.download.selected.loading': 'Cargando...',
      'btn.download.bundle': 'Descargar paquete (.bbsflmt)',
      'btn.download.bundle.loading': 'Cargando...',

      // Folder row
      'folder.presets': '{n} preajustes',
      'folder.expand': 'Hacer clic para expandir',

      // Alerts / errors
      'alert.no.bambu': 'No hay preajustes de BambuStudio disponibles para descargar. Asegúrese de que BambuStudio esté seleccionado como laminador.',
      'alert.no.presets': 'No se proporcionaron preajustes',
      'alert.load.failed': 'No se pudieron cargar los datos de los preajustes. Compruebe su conexión y vuelva a intentarlo.',
      'alert.error.loading': 'Error al cargar los preajustes: {msg}',
      'alert.invalid.url': 'URL de preajuste no válida',
      'alert.error.preset': 'Error al cargar el preajuste: {msg}. Vuelva a intentarlo.',
      'alert.error.download': 'Error al descargar el preajuste: {msg}',

      // Duplicate modal
      'dup.title': '\u26a0\ufe0f Se detectaron archivos duplicados',
      'dup.intro': 'Varios preajustes generan el mismo nombre de archivo. Seleccione qué preajuste desea conservar para cada duplicado:',
      'dup.for.printer': 'Para la impresora: {name}',
      'dup.use.profile': 'Usar el perfil {name}',
      'dup.compatible': 'Compatible con: {list}',
      'dup.cancel': 'Cancelar',
      'dup.confirm': 'Confirmar exportación',

      // BambuStudio Restart Warning Modal
      'modal.restart.title': '\u26a0\ufe0f Es necesario reiniciar BambuStudio',
      'modal.restart.message': '<strong>Importante:</strong> Después de importar los preajustes en BambuStudio, <strong>debe reiniciar el laminador</strong> antes de laminar e imprimir. Si no lo reinicia, podrían aplicarse ajustes incorrectos.',
      'modal.restart.link': 'Ver la incidencia #10583 de GitHub \u2192',
      'modal.restart.cancel': 'Cancelar',
      'modal.restart.confirm': 'Continuar con la descarga',
      'modal.missingvariant.title': '⚠️ Algunas opciones de boquilla no tienen preajuste',
      'modal.missingvariant.intro': 'Algunos preajustes seleccionados no incluyen todas las opciones de boquilla/extrusor para esta impresora. No creamos preajustes para estas variantes:',
      'modal.missingvariant.note': 'Aun así, puede descargar los preajustes — esas opciones de boquilla simplemente no tendrán valores calibrados.',
      'modal.missingvariant.ack': 'Continuar con la descarga',

      // TODO(i18n): English placeholders, pending native-speaker review
      'modal.convert.title': 'How to Import Bambu Studio Presets into Orca Slicer',
      'modal.convert.warning': 'WARNING: Polymaker does not officially support manual preset conversion. Conversion can remove settings, assign incorrect values, or cause other parameter errors. These errors can cause unpredictable printing results. Review all imported parameters and run a test print before you use the converted preset.',
      'modal.convert.intro': "This guide explains how to import print profiles from Bambu Studio, or another printer brand's slicer, into Orca Slicer.",
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">Select Printer and Filament</h3><p>In Bambu Studio, first make sure you have correctly selected the <b>Printer</b> and <b>Filament</b> you want to export, and have applied the parameter configurations you wish to export.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Printer and filament selection in Bambu Studio" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save Project As 3MF File</h3><p>Once configured, click on the File menu and select <b>Save Project As</b> to save the current project as a <code>.3mf</code> file.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Save Project As command in Bambu Studio" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Open Project in Orca Slicer</h3><p>Open Orca Slicer, click <b>Open Project</b> in the File menu, or drag the saved <code>.3mf</code> file into the Orca Slicer window.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Open Project command in Orca Slicer" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Review Import Errors</h3><p>Orca Slicer can show errors for unsupported parameters while it opens the file. Review each message, then confirm or close it to continue.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Unsupported parameter message in Orca Slicer" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Edit Filament</h3><p>After the project loads, find the imported filament and process settings in the left panel. Click the <b>Edit</b> button next to the filament. Check the parameters, then click the <b>Save</b> icon.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Edit filament settings in Orca Slicer" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Save as User Preset</h3><p>In the save dialog, select <b>User preset</b>, then confirm the save. Orca Slicer will store the configuration as a custom preset.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Save as User preset option in Orca Slicer" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Check Correctness</h3><p>Check the imported process and filament parameters, including layer height, extruder temperature, bed temperature, and speed. Compare them with the original Bambu Studio settings before you print.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Imported preset parameters in Orca Slicer" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': 'After you save the custom preset, you can select it directly from the Orca Slicer preset menu.',

      // Install modal
      'modal.install.title': '\ud83d\udce6 Instalación del manual',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': 'Método 1: método de paquete (recomendado)',
      'modal.bambu.method1.steps': [
        'Descargue el archivo de preajuste <strong>.bbsflmt</strong> (o el paquete ZIP) desde la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">página de descargas</a>.',
        'Si es un archivo ZIP, descomprímalo para extraer los archivos .bbsflmt.',
        'Abra Bambu Studio.',
        'Vaya a <strong>Archivo</strong> \u2192 <strong>Importar</strong> \u2192 <strong>Importar preajuste...</strong>.',
        'Seleccione los archivos <strong>.bbsflmt</strong>.',
        'Haga clic en un material de la lista de consumibles del proyecto, seleccione el preajuste personalizado importado y este aparecerá en la lista de preajustes.'
      ],
      'modal.bambu.method1.note': '<strong>Nota:</strong> Los paquetes .bbsflmt solo están disponibles para BambuStudio. El botón de descarga de paquetes aparece cuando se seleccionan preajustes de BambuStudio.',
      'modal.bambu.method2.title': 'Método 2: método de archivo individual',
      'modal.bambu.method2.steps': [
        'Descargue el archivo JSON del preajuste (o el ZIP de un solo archivo) desde la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">página de descargas</a>.',
        'Abra Bambu Studio.',
        'Vaya a <strong>Archivo</strong> \u2192 <strong>Importar</strong> \u2192 <strong>Importar preajuste...</strong>.',
        'Seleccione un archivo JSON o ZIP.',
        'Haga clic en un material de la lista de consumibles del proyecto, seleccione el preajuste personalizado importado y éste aparecerá en la lista de preajustes.'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        'Descargue el preajuste como archivo <strong>JSON</strong> o <strong>ZIP de un solo archivo</strong> desde la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">página de descargas</a>.',
        'Abra OrcaSlicer o ElegooSlicer.',
        'Vaya a <strong>Archivo</strong> \u2192 <strong>Importar</strong>:<ul><li>Para un archivo <strong>JSON</strong>: elija <strong>Importar configuraciones...</strong> (OrcaSlicer) o <strong>Importar preajuste...</strong> (ElegooSlicer) y, a continuación, seleccione el archivo JSON.</li><li>Para un archivo <strong>ZIP</strong>: elija <strong>Importar archivo ZIP...</strong> (o la opción equivalente, p. ej., "Importar archivo ZIP\u2026" en ElegooSlicer) y, a continuación, seleccione el archivo ZIP (no es necesario descomprimirlo).</li></ul>',
        'El preajuste aparecerá en su lista de preajustes.'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        'Descargue el preajuste como archivo <strong>INI</strong> desde la <a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">página de descargas</a>.',
        'Abra PrusaSlicer.',
        'Vaya a <strong>Archivo</strong> \u2192 <strong>Importar</strong> \u2192 <strong>Importar configuración...</strong> y, a continuación, seleccione el archivo INI.',
        'El preajuste de filamento aparecerá en su lista de preajustes.'
      ],

      // Known Issues
      'issues.title': 'Incidencia conocida',
      // TODO(i18n): English placeholders, pending native-speaker review
      'issues.resolved.title': 'Resolved Issues',
      'issues.import.title': 'Discrepancia al importar preajustes de BambuStudio - Corregida',
      'issues.import.issue': '<strong>Problema:</strong> BambuStudio asocia los preajustes de filamento con las impresoras comprobando si el nombre completo del preajuste de impresora (p. ej., "Bambu Lab X1 Carbon 0.4 nozzle") aparece en el campo <code>name</code> del preajuste. Los archivos fuente de Polymaker usan la abreviatura <code>@BBL X1</code>, por lo que la comprobación de la subcadena falla y la temperatura/el tipo de la ranura AMS no se rellenan al asignar el filamento importado.',
      'issues.import.solution': '<strong>Solución:</strong> Este sitio web ahora divide automáticamente las descargas de BambuStudio en archivos por impresora y reescribe el campo <code>name</code> para que contenga el nombre completo del preajuste de impresora. Descargue los preajustes mediante los botones <strong>JSON</strong> o <strong>.bbsflmt</strong> de esta página \u2014 no copie directamente los archivos JSON sin procesar desde GitHub.',
      'issues.import.link': 'Ver la Incidencia #14 de GitHub \u2192',
      'issues.p2s.title': 'Problema de sobrecalentamiento de P2S - Corrección temporal aplicada',
      'issues.p2s.issue': '<strong>Problema:</strong> La impresora P2S puede sobrecalentarse al imprimir materiales con una temperatura de transición vítrea > 50\u00b0C debido a problemas en el G-code inicial.',
      'issues.p2s.solution': '<strong>Solución:</strong> Implementamos una corrección temporal añadiendo comandos de refrigeración de G-code a los preajustes de P2S con una temperatura de transición vítrea > 50\u00b0C. Esta es una solución provisional hasta que Bambu Lab corrija el problema.',
      'issues.p2s.link': 'Ver la Incidencia #8801 de BambuStudio \u2192',
      'issues.p2s.credits': 'Gracias a alexbreinig y capsel22 por identificar esta incidencia.',
      'issues.restart.title': 'Es necesario reiniciar BambuStudio después de importar',
      'issues.restart.issue': '<strong>Problema:</strong> Es posible que BambuStudio no aplique correctamente los preajustes de filamento recién importados hasta que se reinicie la aplicación. Laminar o imprimir sin reiniciarla puede hacer que se usen valores incorrectos de temperatura, flujo u otros ajustes del filamento.',
      'issues.restart.solution': '<strong>Solución:</strong> Reinicie siempre BambuStudio después de importar los preajustes de Polymaker y antes de comenzar a laminar o imprimir. Una ventana emergente también se lo recordará cuando descargue preajustes de BambuStudio desde esta página.',
      'issues.restart.link': 'Ver la Incidencia #10583 de BambuStudio \u2192',
      'issues.aux.title': 'Faltan preajustes para algunas opciones de boquilla/extrusor',
      'issues.aux.issue': '<strong>Problema:</strong> Las impresoras Bambu Lab que ofrecen más de una opción de extrusor/boquilla (como la X2D de varias boquillas y la serie H2) almacenan un conjunto de valores independiente para cada opción \u2014 <code>Direct Drive Standard</code>, <code>Direct Drive High Flow</code>, <code>Bowden Standard</code> y <code>Bowden High Flow</code> \u2014 dentro de un único preajuste de filamento. Para algunos materiales, solo calibramos la opción principal (normalmente <code>Direct Drive Standard</code>), por lo que las demás opciones de boquilla, incluida la boquilla auxiliar (Bowden), quedan vacías y no tienen valores calibrados.',

      // Footer
      'footer.links': 'Enlaces',
      'footer.social': 'Redes sociales',
      'footer.readme': 'Para obtener más información, consulte ',
      'footer.readme.link': 'README',

      // Language switcher
      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      // Missing value fallbacks
      'value.unknown': 'Desconocido',
      'value.unknown.filament': 'Filamento desconocido',
      'value.none': '-',

      // Download button titles
      'title.download.json': 'Descargar archivo de preajuste',
      'title.download.bundle': 'Descargar como paquete de BambuStudio',

      // Filename defaults
      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    ja: {
      // Hero
      'hero.logo.alt': 'Polymaker',
      'hero.title': 'フィラメントプリセット',
      'hero.desc': 'スライサーを選択して、Bambu Studio、OrcaSlicer、ElegooSlicer、PrusaSlicer向けのPolymaker印刷プロファイルとフィラメントプリセットを表示・ダウンロードできます',
      'hero.howto': '使い方',
      'product.htPlaPro.title': 'Polymaker™ HT-PLA Proのご紹介',
      'product.htPlaPro.tagline': '耐熱性と耐衝撃性を備えた、進化したPLA。',
      'product.htPlaPro.cta': '詳しく見る',

      // LayerHub banner
      'banner.title': '公式プリセットと世界中のクリエイター',
      'banner.title.line2': 'すべてLayerHubに集結',
      'banner.subtitle': 'お探しのフィラメントプリセットが見つかりませんか？<br>LayerHubでは、公式おすすめプリセットや世界中のクリエイターが共有したプリセットを見つけたり、ご自身のプリセットを共有したりできます。',
      'banner.submit': '今すぐ見る',

      // Filters
      'filter.slicer.label': 'スライサーを選択',
      'filter.slicer.placeholder': 'スライサーを選択',
      'filter.slicer.notice': '各プリセットは、素材、プリンターモデル、スライサーの特定の組み合わせに合わせて調整されています。お使いのスライサー向けのプリセットがなく、別のスライサー向けのものがある場合は、手動で調整できます。',
      'filter.slicer.guide': '変換ガイドを開く',
      'filter.series.label': 'シリーズ',
      'filter.brand.label': 'プリンターブランド',
      'filter.model.label': 'プリンターモデル',
      'filter.all': 'すべて',
      'filter.all.series': 'すべてのシリーズ',
      'filter.all.brands': 'すべてのブランド',
      'filter.all.models': 'すべてのモデル',
      'filter.strict': '厳密モード：このプリンター専用に作成されたプリセットのみ表示',

      // List / table
      'list.title': 'プリセット',
      'list.loading': '読み込み中\u2026',
      'list.count': '{m}種類の素材に{n}件のプリセットがあります。',
      'list.failed': '読み込みに失敗しました：{msg}',
      'table.material': '素材',
      'table.brand': 'プリンターブランド',
      'table.printer': 'プリンター',
      'table.compatible': '対応プリンター',
      'table.modified': '最終更新日',
      'table.action': 'ダウンロード',

      // Buttons
      'btn.download.selected': '選択項目をダウンロード',
      'btn.download.selected.loading': '読み込み中...',
      'btn.download.bundle': 'バンドルをダウンロード（.bbsflmt）',
      'btn.download.bundle.loading': '読み込み中...',

      // Folder row
      'folder.presets': '{n}件のプリセット',
      'folder.expand': 'クリックして展開',

      // Alerts / errors
      'alert.no.bambu': 'ダウンロード可能なBambuStudioプリセットがありません。スライサーとしてBambuStudioが選択されていることを確認してください。',
      'alert.no.presets': 'プリセットがありません',
      'alert.load.failed': 'プリセットデータを読み込めませんでした。接続を確認して、もう一度お試しください。',
      'alert.error.loading': 'プリセットの読み込み中にエラーが発生しました：{msg}',
      'alert.invalid.url': 'プリセットURLが無効です',
      'alert.error.preset': 'プリセットの読み込み中にエラーが発生しました：{msg}。もう一度お試しください。',
      'alert.error.download': 'プリセットのダウンロード中にエラーが発生しました：{msg}',

      // Duplicate modal
      'dup.title': '\u26a0\ufe0f 重複ファイルが検出されました',
      'dup.intro': '複数のプリセットから同じファイル名が生成されます。重複ごとに残すプリセットを選択してください：',
      'dup.for.printer': '対象プリンター：{name}',
      'dup.use.profile': '{name}プロファイルを使用',
      'dup.compatible': '対応機種：{list}',
      'dup.cancel': 'キャンセル',
      'dup.confirm': 'エクスポートを確定',

      // BambuStudio Restart Warning Modal
      'modal.restart.title': '\u26a0\ufe0f BambuStudioの再起動が必要です',
      'modal.restart.message': '<strong>重要：</strong> BambuStudioにプリセットをインポートした後は、スライスや印刷を行う前に<strong>必ずスライサーを再起動してください</strong>。再起動しないと、誤った設定が適用される可能性があります。',
      'modal.restart.link': 'GitHub Issue #10583を見る \u2192',
      'modal.restart.cancel': 'キャンセル',
      'modal.restart.confirm': 'ダウンロードを続ける',
      'modal.missingvariant.title': '⚠️ 一部のノズルオプションにはプリセットがありません',
      'modal.missingvariant.intro': '選択したプリセットには、このプリンターのすべてのノズル／エクストルーダーオプションが含まれていません。次のバリエーション用プリセットは作成されていません：',
      'modal.missingvariant.note': 'ダウンロードは続行できますが、該当するノズルオプションには調整済みの値がありません。',
      'modal.missingvariant.ack': 'ダウンロードを続ける',

      'modal.convert.title': 'Bambu StudioのプリセットをOrca Slicerにインポートする方法',
      'modal.convert.warning': '警告：Polymakerは手動によるプリセット変換を公式にはサポートしていません。変換によって設定が削除されたり、誤った値が割り当てられたり、その他のパラメーターエラーが発生したりする可能性があります。これらのエラーは予期しない印刷結果につながることがあります。使用前に、インポートしたすべてのパラメーターを確認し、テスト印刷を行ってください。',
      'modal.convert.intro': 'このガイドでは、Bambu Studioまたは他社製プリンターのスライサーから印刷プロファイルをOrca Slicerへインポートする方法を説明します。',
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">プリンターとフィラメントを選択</h3><p>Bambu Studioで、エクスポートする<b>プリンター</b>と<b>フィラメント</b>が正しく選択され、エクスポートしたいパラメーター設定が適用されていることを確認します。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Bambu Studioでのプリンターとフィラメントの選択" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">プロジェクトを3MFファイルとして保存</h3><p>設定が完了したら、ファイルメニューから<b>名前を付けてプロジェクトを保存</b>を選択し、現在のプロジェクトを<code>.3mf</code>ファイルとして保存します。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Bambu Studioの名前を付けてプロジェクトを保存コマンド" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Orca Slicerでプロジェクトを開く</h3><p>Orca Slicerを開き、ファイルメニューの<b>プロジェクトを開く</b>をクリックするか、保存した<code>.3mf</code>ファイルをOrca Slicerのウィンドウにドラッグします。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Orca Slicerのプロジェクトを開くコマンド" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">インポートエラーを確認</h3><p>Orca Slicerでファイルを開く際、未対応のパラメーターに関するエラーが表示されることがあります。各メッセージを確認し、確定または閉じて続行します。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Orca Slicerの未対応パラメーターに関するメッセージ" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">フィラメントを編集</h3><p>プロジェクトが読み込まれたら、左パネルでインポートしたフィラメントとプロセス設定を探します。フィラメントの横にある<b>編集</b>ボタンをクリックし、パラメーターを確認してから<b>保存</b>アイコンをクリックします。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Orca Slicerでのフィラメント設定の編集" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">ユーザープリセットとして保存</h3><p>保存ダイアログで<b>ユーザープリセット</b>を選択し、保存を確定します。Orca Slicerにカスタムプリセットとして設定が保存されます。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Orca Slicerのユーザープリセットとして保存オプション" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">設定の正しさを確認</h3><p>レイヤー高さ、エクストルーダー温度、ベッド温度、速度など、インポートしたプロセスとフィラメントのパラメーターを確認します。印刷前に元のBambu Studioの設定と比較してください。</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Orca Slicerにインポートされたプリセットパラメーター" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': 'カスタムプリセットを保存すると、Orca Slicerのプリセットメニューから直接選択できます。',

      // Install modal
      'modal.install.title': '\ud83d\udce6 手動インストール',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': '方法1：バンドル方式（推奨）',
      'modal.bambu.method1.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">ダウンロードページ</a>からプリセットの<strong>.bbsflmt</strong>ファイル（またはバンドルZIP）をダウンロードします。',
        'ZIPファイルの場合は展開し、.bbsflmtファイルを取り出します。',
        'Bambu Studioを開きます。',
        '<strong>ファイル</strong> \u2192 <strong>インポート</strong> \u2192 <strong>プリセットをインポート...</strong>の順に選択します。',
        '<strong>.bbsflmt</strong>ファイルを選択します。',
        'プロジェクトの消耗品リストで素材をクリックし、インポートしたカスタムプリセットを選択すると、プリセットリストに表示されます。'
      ],
      'modal.bambu.method1.note': '<strong>注：</strong> .bbsflmtバンドルはBambuStudioでのみ使用できます。BambuStudioプリセットを選択すると、バンドルのダウンロードボタンが表示されます。',
      'modal.bambu.method2.title': '方法2：個別ファイル方式',
      'modal.bambu.method2.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">ダウンロードページ</a>からプリセットのJSONファイル（または単一ファイルのZIP）をダウンロードします。',
        'Bambu Studioを開きます。',
        '<strong>ファイル</strong> \u2192 <strong>インポート</strong> \u2192 <strong>プリセットをインポート...</strong>の順に選択します。',
        'JSONまたはZIPファイルを選択します。',
        'プロジェクトの消耗品リストで素材をクリックし、インポートしたカスタムプリセットを選択すると、プリセットリストに表示されます。'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">ダウンロードページ</a>からプリセットを<strong>JSON</strong>または<strong>単一ファイルのZIP</strong>としてダウンロードします。',
        'OrcaSlicerまたはElegooSlicerを開きます。',
        '<strong>ファイル</strong> \u2192 <strong>インポート</strong>の順に選択します：<ul><li><strong>JSON</strong>ファイルの場合：<strong>設定をインポート...</strong>（OrcaSlicer）または<strong>プリセットをインポート...</strong>（ElegooSlicer）を選択し、JSONファイルを指定します。</li><li><strong>ZIP</strong>ファイルの場合：<strong>ZIPアーカイブをインポート...</strong>（またはElegooSlicerの「ZIPアーカイブをインポート\u2026」など同等の項目）を選択し、ZIPファイルを指定します（展開は不要です）。</li></ul>',
        'プリセットがプリセットリストに表示されます。'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">ダウンロードページ</a>からプリセットを<strong>INI</strong>ファイルとしてダウンロードします。',
        'PrusaSlicerを開きます。',
        '<strong>ファイル</strong> \u2192 <strong>インポート</strong> \u2192 <strong>設定をインポート...</strong>の順に選択し、INIファイルを指定します。',
        'フィラメントプリセットがプリセットリストに表示されます。'
      ],

      // Known Issues
      'issues.title': '既知の問題',
      'issues.resolved.title': '解決済みの問題',
      'issues.import.title': 'BambuStudioプリセットのインポート不一致 - 修正済み',
      'issues.import.issue': '<strong>問題：</strong> BambuStudioは、プリンターの完全なプリセット名（例：「Bambu Lab X1 Carbon 0.4 nozzle」）がフィラメントプリセットの<code>name</code>フィールドに含まれているかを確認して、両者を対応付けます。Polymakerのソースファイルでは<code>@BBL X1</code>という略称を使用しているため、部分文字列の確認に失敗し、インポートしたフィラメントを割り当ててもAMSスロットの温度／タイプが入力されません。',
      'issues.import.solution': '<strong>解決策：</strong> このウェブサイトでは、BambuStudioのダウンロードをプリンターごとのファイルに自動分割し、<code>name</code>フィールドにプリンターの完全なプリセット名が含まれるよう書き換えるようになりました。GitHubの生のJSONファイルを直接コピーせず、このページの<strong>JSON</strong>または<strong>.bbsflmt</strong>ボタンからプリセットをダウンロードしてください。',
      'issues.import.link': 'GitHub Issue #14を見る \u2192',
      'issues.p2s.title': 'P2Sの過熱問題 - 暫定修正を適用済み',
      'issues.p2s.issue': '<strong>問題：</strong> P2Sプリンターでは、開始G-codeの問題により、ガラス転移温度が50\u00b0Cを超える素材を印刷すると過熱する可能性があります。',
      'issues.p2s.solution': '<strong>解決策：</strong> ガラス転移温度が50\u00b0Cを超えるP2Sプリセットに冷却G-codeコマンドを追加する暫定修正を実装しました。Bambu Labがこの問題を修正するまでの一時的な回避策です。',
      'issues.p2s.link': 'BambuStudio Issue #8801を見る \u2192',
      'issues.p2s.credits': 'この問題を特定してくださったalexbreinigさんとcapsel22さんに感謝します。',
      'issues.restart.title': 'インポート後にBambuStudioの再起動が必要',
      'issues.restart.issue': '<strong>問題：</strong> BambuStudioを再起動するまで、新しくインポートしたフィラメントプリセットが正しく適用されない場合があります。再起動せずにスライスまたは印刷すると、温度、流量、その他のフィラメント設定に誤った値が使用される可能性があります。',
      'issues.restart.solution': '<strong>解決策：</strong> Polymakerプリセットをインポートした後は、スライスや印刷を始める前に必ずBambuStudioを再起動してください。このページからBambuStudioプリセットをダウンロードする際にも、ポップアップでお知らせします。',
      'issues.restart.link': 'BambuStudio Issue #10583を見る \u2192',
      'issues.aux.title': '一部のノズル／エクストルーダーオプション用プリセットがありません',
      'issues.aux.issue': '<strong>問題：</strong> 複数のエクストルーダー／ノズルオプションを備えたBambu Labプリンター（マルチノズルのX2DやH2シリーズなど）では、1つのフィラメントプリセット内に各オプション（<code>Direct Drive Standard</code>、<code>Direct Drive High Flow</code>、<code>Bowden Standard</code>、<code>Bowden High Flow</code>）用の値が個別に保存されます。一部の素材では主要オプション（通常は<code>Direct Drive Standard</code>）のみを調整しているため、補助（Bowden）ノズルを含む他のノズルオプションは空欄で、調整済みの値がありません。',

      // Footer
      'footer.links': 'リンク',
      'footer.social': 'ソーシャルメディア',
      'footer.readme': '詳しくは',
      'footer.readme.link': 'READMEをご覧ください',

      // Language switcher
      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      // Missing value fallbacks
      'value.unknown': '不明',
      'value.unknown.filament': '不明なフィラメント',
      'value.none': '-',

      // Download button titles
      'title.download.json': 'プリセットファイルをダウンロード',
      'title.download.bundle': 'BambuStudioバンドルとしてダウンロード',

      // Filename defaults
      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    },

    ko: {
      // Hero
      'hero.logo.alt': 'Polymaker',
      'hero.title': '필라멘트 프리셋',
      'hero.desc': '슬라이서를 선택하여 Bambu Studio, OrcaSlicer, ElegooSlicer, PrusaSlicer용 Polymaker 인쇄 프로필과 필라멘트 프리셋을 보고 다운로드하세요',
      'hero.howto': '사용 방법',
      'product.htPlaPro.title': 'Polymaker™ HT-PLA Pro 소개',
      'product.htPlaPro.tagline': '내열성. 내충격성. 여전히 PLA.',
      'product.htPlaPro.cta': '자세히 보기',

      // LayerHub banner
      'banner.title': '공식 프리셋 + 전 세계 크리에이터',
      'banner.title.line2': '모두 LayerHub에서',
      'banner.subtitle': '원하는 필라멘트 프리셋을 찾지 못하셨나요?<br>LayerHub는 공식 추천 프리셋과 전 세계 크리에이터가 공유한 프리셋을 발견하고, 직접 공유할 수도 있는 커뮤니티 플랫폼입니다.',
      'banner.submit': '지금 살펴보기',

      // Filters
      'filter.slicer.label': '슬라이서 선택',
      'filter.slicer.placeholder': '슬라이서 선택',
      'filter.slicer.notice': '각 프리셋은 소재, 프린터 모델, 슬라이서의 특정 조합에 맞춰 조정되어 있습니다. 사용 중인 슬라이서용 프리셋이 없고 다른 슬라이서용 프리셋이 있는 경우 수동으로 조정할 수 있습니다.',
      'filter.slicer.guide': '변환 가이드 열기',
      'filter.series.label': '시리즈',
      'filter.brand.label': '프린터 브랜드',
      'filter.model.label': '프린터 모델',
      'filter.all': '전체',
      'filter.all.series': '모든 시리즈',
      'filter.all.brands': '모든 브랜드',
      'filter.all.models': '모든 모델',
      'filter.strict': '엄격 모드: 이 프린터 전용으로 만든 프리셋만 표시',

      // List / table
      'list.title': '프리셋',
      'list.loading': '불러오는 중\u2026',
      'list.count': '{m}가지 소재에 {n}개의 프리셋이 있습니다.',
      'list.failed': '불러오지 못했습니다: {msg}',
      'table.material': '소재',
      'table.brand': '프린터 브랜드',
      'table.printer': '프린터',
      'table.compatible': '호환 프린터',
      'table.modified': '최종 수정일',
      'table.action': '다운로드',

      // Buttons
      'btn.download.selected': '선택 항목 다운로드',
      'btn.download.selected.loading': '불러오는 중...',
      'btn.download.bundle': '번들 다운로드 (.bbsflmt)',
      'btn.download.bundle.loading': '불러오는 중...',

      // Folder row
      'folder.presets': '{n}개 프리셋',
      'folder.expand': '클릭하여 펼치기',

      // Alerts / errors
      'alert.no.bambu': '다운로드할 수 있는 BambuStudio 프리셋이 없습니다. 슬라이서로 BambuStudio가 선택되어 있는지 확인하세요.',
      'alert.no.presets': '제공된 프리셋이 없습니다',
      'alert.load.failed': '프리셋 데이터를 불러오지 못했습니다. 연결을 확인한 후 다시 시도하세요.',
      'alert.error.loading': '프리셋을 불러오는 중 오류가 발생했습니다: {msg}',
      'alert.invalid.url': '프리셋 URL이 올바르지 않습니다',
      'alert.error.preset': '프리셋을 불러오는 중 오류가 발생했습니다: {msg}. 다시 시도하세요.',
      'alert.error.download': '프리셋을 다운로드하는 중 오류가 발생했습니다: {msg}',

      // Duplicate modal
      'dup.title': '\u26a0\ufe0f 중복 파일이 감지되었습니다',
      'dup.intro': '여러 프리셋이 같은 파일 이름을 생성하고 있습니다. 중복마다 유지할 프리셋을 선택하세요:',
      'dup.for.printer': '프린터: {name}',
      'dup.use.profile': '{name} 프로필 사용',
      'dup.compatible': '호환: {list}',
      'dup.cancel': '취소',
      'dup.confirm': '내보내기 확인',

      // BambuStudio Restart Warning Modal
      'modal.restart.title': '\u26a0\ufe0f BambuStudio를 다시 시작해야 합니다',
      'modal.restart.message': '<strong>중요:</strong> BambuStudio에 프리셋을 가져온 뒤에는 슬라이싱과 인쇄를 시작하기 전에 <strong>슬라이서를 반드시 다시 시작</strong>해야 합니다. 다시 시작하지 않으면 잘못된 설정이 적용될 수 있습니다.',
      'modal.restart.link': 'GitHub 이슈 #10583 보기 \u2192',
      'modal.restart.cancel': '취소',
      'modal.restart.confirm': '다운로드 계속',
      'modal.missingvariant.title': '⚠️ 일부 노즐 옵션에는 프리셋이 없습니다',
      'modal.missingvariant.intro': '선택한 프리셋에는 이 프린터의 모든 노즐/익스트루더 옵션이 포함되어 있지 않습니다. 다음 변형에 대한 프리셋은 만들지 않았습니다:',
      'modal.missingvariant.note': '다운로드는 계속할 수 있지만, 해당 노즐 옵션에는 조정된 값이 없습니다.',
      'modal.missingvariant.ack': '다운로드 계속',

      'modal.convert.title': 'Bambu Studio 프리셋을 Orca Slicer로 가져오는 방법',
      'modal.convert.warning': '경고: Polymaker는 수동 프리셋 변환을 공식적으로 지원하지 않습니다. 변환 과정에서 설정이 삭제되거나 잘못된 값이 지정되거나 다른 매개변수 오류가 발생할 수 있습니다. 이러한 오류는 예측할 수 없는 인쇄 결과로 이어질 수 있습니다. 변환된 프리셋을 사용하기 전에 가져온 모든 매개변수를 확인하고 테스트 인쇄를 진행하세요.',
      'modal.convert.intro': '이 가이드는 Bambu Studio 또는 다른 프린터 브랜드의 슬라이서에서 인쇄 프로필을 Orca Slicer로 가져오는 방법을 설명합니다.',
      'modal.convert.steps': [
        '<h3 class="conversion-step-title">프린터와 필라멘트 선택</h3><p>Bambu Studio에서 내보낼 <b>프린터</b>와 <b>필라멘트</b>가 올바르게 선택되어 있고, 내보내려는 매개변수 설정이 적용되어 있는지 먼저 확인하세요.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-1.png" alt="Bambu Studio에서 프린터와 필라멘트 선택" width="1915" height="1021" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">프로젝트를 3MF 파일로 저장</h3><p>설정이 끝나면 파일 메뉴에서 <b>프로젝트를 다른 이름으로 저장</b>을 선택하여 현재 프로젝트를 <code>.3mf</code> 파일로 저장하세요.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-2.png" alt="Bambu Studio의 프로젝트를 다른 이름으로 저장 명령" width="1919" height="1011" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">Orca Slicer에서 프로젝트 열기</h3><p>Orca Slicer를 열고 파일 메뉴에서 <b>프로젝트 열기</b>를 클릭하거나, 저장한 <code>.3mf</code> 파일을 Orca Slicer 창으로 끌어다 놓으세요.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-3.png" alt="Orca Slicer의 프로젝트 열기 명령" width="1911" height="1015" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">가져오기 오류 확인</h3><p>Orca Slicer가 파일을 여는 동안 지원되지 않는 매개변수에 대한 오류를 표시할 수 있습니다. 각 메시지를 확인한 뒤 확인하거나 닫고 계속하세요.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-4.png" alt="Orca Slicer의 지원되지 않는 매개변수 메시지" width="1918" height="1005" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">필라멘트 편집</h3><p>프로젝트가 로드되면 왼쪽 패널에서 가져온 필라멘트와 프로세스 설정을 찾으세요. 필라멘트 옆의 <b>편집</b> 버튼을 클릭하고 매개변수를 확인한 다음 <b>저장</b> 아이콘을 클릭하세요.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-5.png" alt="Orca Slicer에서 필라멘트 설정 편집" width="1917" height="1020" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">사용자 프리셋으로 저장</h3><p>저장 대화상자에서 <b>사용자 프리셋</b>을 선택한 뒤 저장을 확인하세요. Orca Slicer가 이 구성을 사용자 지정 프리셋으로 저장합니다.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-6.png" alt="Orca Slicer의 사용자 프리셋으로 저장 옵션" width="1919" height="1017" loading="lazy" decoding="async">',
        '<h3 class="conversion-step-title">설정 정확성 확인</h3><p>레이어 높이, 익스트루더 온도, 베드 온도, 속도를 포함해 가져온 프로세스와 필라멘트 매개변수를 확인하세요. 인쇄하기 전에 원래 Bambu Studio 설정과 비교하세요.</p><img class="conversion-step-image" src="assets/conversion-guide/en-step-7.png" alt="Orca Slicer로 가져온 프리셋 매개변수" width="1915" height="1015" loading="lazy" decoding="async">'
      ],
      'modal.convert.complete': '사용자 지정 프리셋을 저장하면 Orca Slicer 프리셋 메뉴에서 바로 선택할 수 있습니다.',

      // Install modal
      'modal.install.title': '\ud83d\udce6 수동 설치',
      'modal.bambu.title': 'Bambu Studio',
      'modal.bambu.method1.title': '방법 1: 번들 방식(권장)',
      'modal.bambu.method1.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">다운로드 페이지</a>에서 프리셋 <strong>.bbsflmt</strong> 파일(또는 번들 ZIP)을 다운로드하세요.',
        'ZIP 파일인 경우 압축을 풀어 .bbsflmt 파일을 추출하세요.',
        'Bambu Studio를 여세요.',
        '<strong>파일</strong> \u2192 <strong>가져오기</strong> \u2192 <strong>프리셋 가져오기...</strong>로 이동하세요.',
        '<strong>.bbsflmt</strong> 파일을 선택하세요.',
        '프로젝트 소모품 목록에서 소재를 클릭하고 가져온 사용자 지정 프리셋을 선택하면 프리셋 목록에 표시됩니다.'
      ],
      'modal.bambu.method1.note': '<strong>참고:</strong> .bbsflmt 번들은 BambuStudio에서만 사용할 수 있습니다. BambuStudio 프리셋을 선택하면 번들 다운로드 버튼이 나타납니다.',
      'modal.bambu.method2.title': '방법 2: 개별 파일 방식',
      'modal.bambu.method2.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">다운로드 페이지</a>에서 프리셋 JSON 파일(또는 단일 파일 ZIP)을 다운로드하세요.',
        'Bambu Studio를 여세요.',
        '<strong>파일</strong> \u2192 <strong>가져오기</strong> \u2192 <strong>프리셋 가져오기...</strong>로 이동하세요.',
        'JSON 또는 ZIP 파일을 선택하세요.',
        '프로젝트 소모품 목록에서 소재를 클릭하고 가져온 사용자 지정 프리셋을 선택하면 프리셋 목록에 표시됩니다.'
      ],
      'modal.orca.title': 'OrcaSlicer / ElegooSlicer',
      'modal.orca.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">다운로드 페이지</a>에서 프리셋을 <strong>JSON</strong> 또는 <strong>단일 파일 ZIP</strong>으로 다운로드하세요.',
        'OrcaSlicer 또는 ElegooSlicer를 여세요.',
        '<strong>파일</strong> \u2192 <strong>가져오기</strong>로 이동하세요:<ul><li><strong>JSON</strong> 파일: <strong>설정 가져오기...</strong>(OrcaSlicer) 또는 <strong>프리셋 가져오기...</strong>(ElegooSlicer)를 선택한 다음 JSON 파일을 선택하세요.</li><li><strong>ZIP</strong> 파일: <strong>ZIP 아카이브 가져오기...</strong>(또는 ElegooSlicer의 "ZIP 아카이브 가져오기\u2026" 등 동일한 항목)를 선택한 다음 ZIP 파일을 선택하세요(압축을 풀 필요 없음).</li></ul>',
        '프리셋이 프리셋 목록에 표시됩니다.'
      ],
      'modal.prusa.title': 'PrusaSlicer',
      'modal.prusa.steps': [
        '<a href="https://presets.polymaker.com" target="_blank" rel="noopener noreferrer">다운로드 페이지</a>에서 프리셋을 <strong>INI</strong> 파일로 다운로드하세요.',
        'PrusaSlicer를 여세요.',
        '<strong>파일</strong> \u2192 <strong>가져오기</strong> \u2192 <strong>구성 가져오기...</strong>로 이동한 다음 INI 파일을 선택하세요.',
        '필라멘트 프리셋이 프리셋 목록에 표시됩니다.'
      ],

      // Known Issues
      'issues.title': '알려진 문제',
      'issues.resolved.title': '해결된 문제',
      'issues.import.title': 'BambuStudio 프리셋 가져오기 불일치 - 수정됨',
      'issues.import.issue': '<strong>문제:</strong> BambuStudio는 프린터 프리셋의 전체 이름(예: "Bambu Lab X1 Carbon 0.4 nozzle")이 필라멘트 프리셋의 <code>name</code> 필드에 포함되어 있는지 확인해 프린터와 연결합니다. Polymaker 원본 파일은 <code>@BBL X1</code> 약어를 사용하므로 부분 문자열 확인에 실패하고, 가져온 필라멘트를 지정해도 AMS 슬롯의 온도/유형이 채워지지 않습니다.',
      'issues.import.solution': '<strong>해결 방법:</strong> 이제 이 웹사이트는 BambuStudio 다운로드를 프린터별 파일로 자동 분할하고, <code>name</code> 필드에 프린터 프리셋의 전체 이름이 들어가도록 다시 작성합니다. GitHub의 원본 JSON 파일을 직접 복사하지 말고, 이 페이지의 <strong>JSON</strong> 또는 <strong>.bbsflmt</strong> 버튼으로 프리셋을 다운로드하세요.',
      'issues.import.link': 'GitHub 이슈 #14 보기 \u2192',
      'issues.p2s.title': 'P2S 과열 문제 - 임시 수정 적용됨',
      'issues.p2s.issue': '<strong>문제:</strong> P2S 프린터는 시작 G-code 문제로 인해 유리 전이 온도가 50\u00b0C를 넘는 소재를 인쇄할 때 과열될 수 있습니다.',
      'issues.p2s.solution': '<strong>해결 방법:</strong> 유리 전이 온도가 50\u00b0C를 넘는 P2S 프리셋에 냉각 G-code 명령을 추가하는 임시 수정을 적용했습니다. Bambu Lab이 이 문제를 수정할 때까지의 임시 해결 방법입니다.',
      'issues.p2s.link': 'BambuStudio 이슈 #8801 보기 \u2192',
      'issues.p2s.credits': '이 문제를 찾아 주신 alexbreinig님과 capsel22님께 감사드립니다.',
      'issues.restart.title': '가져온 뒤 BambuStudio를 다시 시작해야 함',
      'issues.restart.issue': '<strong>문제:</strong> BambuStudio는 애플리케이션을 다시 시작할 때까지 새로 가져온 필라멘트 프리셋을 올바르게 적용하지 않을 수 있습니다. 다시 시작하지 않고 슬라이싱하거나 인쇄하면 온도, 유량 또는 기타 필라멘트 설정에 잘못된 값이 사용될 수 있습니다.',
      'issues.restart.solution': '<strong>해결 방법:</strong> Polymaker 프리셋을 가져온 뒤에는 슬라이싱이나 인쇄를 시작하기 전에 항상 BambuStudio를 다시 시작하세요. 이 페이지에서 BambuStudio 프리셋을 다운로드할 때도 경고 팝업이 안내합니다.',
      'issues.restart.link': 'BambuStudio 이슈 #10583 보기 \u2192',
      'issues.aux.title': '일부 노즐/익스트루더 옵션용 프리셋이 없음',
      'issues.aux.issue': '<strong>문제:</strong> 익스트루더/노즐 옵션이 둘 이상인 Bambu Lab 프린터(멀티 노즐 X2D와 H2 시리즈 등)는 하나의 필라멘트 프리셋 안에 각 옵션(<code>Direct Drive Standard</code>, <code>Direct Drive High Flow</code>, <code>Bowden Standard</code>, <code>Bowden High Flow</code>)의 값을 따로 저장합니다. 일부 소재는 주요 옵션(보통 <code>Direct Drive Standard</code>)만 조정했기 때문에 보조(Bowden) 노즐을 포함한 나머지 노즐 옵션은 비어 있으며 조정된 값이 없습니다.',

      // Footer
      'footer.links': '링크',
      'footer.social': '소셜 계정',
      'footer.readme': '자세한 내용은',
      'footer.readme.link': 'README를 참조하세요',

      // Language switcher
      'lang.en': 'English',
      'lang.zh': '中文',
      'lang.de': 'Deutsch',
      'lang.it': 'Italiano',
      'lang.fr': 'Français',
      'lang.es': 'Español',
      'lang.ja': '日本語',
      'lang.ko': '한국어',

      // Missing value fallbacks
      'value.unknown': '알 수 없음',
      'value.unknown.filament': '알 수 없는 필라멘트',
      'value.none': '-',

      // Download button titles
      'title.download.json': '프리셋 파일 다운로드',
      'title.download.bundle': 'BambuStudio 번들로 다운로드',

      // Filename defaults
      'filename.preset': 'preset.json',
      'filename.bundle': 'polymaker-bundle.bbsflmt'
    }
  };

  var currentLang = 'en';

  function detectLang() {
    var lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase().split(/[-_]/)[0];
    return TRANSLATIONS[lang] ? lang : 'en';
  }

  function t(key, vars) {
    var str = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
              (TRANSLATIONS['en'] && TRANSLATIONS['en'][key]) ||
              key;
    if (vars) {
      for (var k in vars) {
        if (vars.hasOwnProperty(k)) {
          str = str.replace('{' + k + '}', vars[k]);
        }
      }
    }
    return str;
  }

  function renderModalSteps(key) {
    var steps = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
                (TRANSLATIONS['en'] && TRANSLATIONS['en'][key]) || [];
    return steps.map(function (step) {
      return '<li>' + step + '</li>';
    }).join('');
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;

    // Update data-i18n elements (plain text)
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    }

    // Update data-i18n-html elements (allow HTML content from trusted translation sources)
    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlEls.length; j++) {
      var hEl = htmlEls[j];
      var hKey = hEl.getAttribute('data-i18n-html');
      hEl.innerHTML = t(hKey);
    }

    // Render install modal step lists
    var stepTargets = document.querySelectorAll('[data-i18n-steps]');
    for (var k = 0; k < stepTargets.length; k++) {
      var stepEl = stepTargets[k];
      var stepKey = stepEl.getAttribute('data-i18n-steps');
      stepEl.innerHTML = renderModalSteps(stepKey);
    }

    // Update active lang label in dropdown
    var activeLangLabel = document.getElementById('lang-dropdown-label');
    if (activeLangLabel) {
      activeLangLabel.textContent = lang === 'zh' ? '中文' : lang.toUpperCase();
    }

    // Mark active item in lang list
    var langItems = document.querySelectorAll('.lang-option');
    for (var m = 0; m < langItems.length; m++) {
      var item = langItems[m];
      if (item.getAttribute('data-lang') === lang) {
        item.classList.add('is-active');
      } else {
        item.classList.remove('is-active');
      }
    }

    var logoEl = document.getElementById('hero-logo');
    if (logoEl) {
      logoEl.src = LOGO_SRC[lang] || LOGO_SRC.en;
      logoEl.alt = t('hero.logo.alt');
    }

    if (document.documentElement) {
      document.documentElement.setAttribute('lang', lang);
    }

    // Notify app.js to re-render dynamic content
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  function getCurrentLang() {
    return currentLang;
  }

  return { t: t, applyLanguage: applyLanguage, detectLang: detectLang, getCurrentLang: getCurrentLang };
})();

// Expose global t() used by app.js
function t(key, vars) { return I18N.t(key, vars); }
