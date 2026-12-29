# 所需的成员变量

CETLFrame 中的这些成员变量向 EmEditor 提供插件的名称、图标等信息。要编译插件，必须定义所有这些变量，但框架 (etlframe.h) 不使用的 \_MAX\_EE\_VERSION、\_MIN\_EE\_VERSION 和 \_SUPPORT\_EE\_STD 除外。名称以 \_ID 开头的变量需要资源的 ID。

| 标识名 | 说明 |
| --- | --- |
| \_IDS\_NAME | 在“自定义插件”窗口中显示为“名称”。 |
| \_IDS\_MENU | 显示在 **插件** 菜单中。 |
| \_IDS\_STATUS | 显示在插件工具栏的工具提示和状态栏中。 |
| \_IDS\_VER | 在“自定义插件”窗口中显示为“版本”。 |
| \_USE\_LOC\_DLL | 指定从何处加载本地化资源。LOC\_USE\_PLUGIN\_DLL (0)：插件 DLL 中的资源。LOC\_USE\_LOC\_DLL (1)：包含多语言用户界面资源的独立 DLL，放置在插件的 mui 子文件夹中。LOC\_USE\_EMEDLOC\_DLL (2)：EmEditor 语言 DLL (emedloc.dll)。 |
| \_IDB\_BITMAP | 16 色，16x16 px。用作所有工具栏调色板和大小的默认图标的位图图像。如果 EmEditor 未加载图标，请尝试在“画图”中将其导出。以下图标图像用于在使用不同的工具栏设置时进行最佳显示。 |
| \_IDB\_16C\_24 | 16 色，24x24 px。 |
| \_IDB\_TRUE\_16\_DEFAULT | 真色彩 (24 或 32 位)，16x16 px。 |
| \_IDB\_TRUE\_16\_HOT | 真色彩，16x16 px。光标悬停在图标上时显示此图像。 |
| \_IDB\_TRUE\_16\_BW | 真色彩，16x16 px，黑白。当插件停用时显示。 |
| \_IDB\_TRUE\_24\_DEFAULT | 真色彩，24x24 px。 |
| \_IDB\_TRUE\_24\_HOT | 真色彩，24x24 px。光标悬停在图标上时显示此图像。 |
| \_IDB\_TRUE\_24\_BW | 真色彩，24x24 px，黑白。 |
| \_MASK\_TRUE\_COLOR | 在真色彩图标中变透明的颜色。用 RGB(r,g,b) 设置值。 |
| \_ALLOW\_OPEN\_SAME\_GROUP | 如果插件允许 EmEditor 在同一个群组中打开新文件，则为 TRUE。 |
| \_ALLOW\_MULTIPLE\_INSTANCES | 如果插件支持多个实例，则为 TRUE。 如果允许插件同时在多个框架中运行，则此消息应该返回 TRUE。 请注意，全局变量将在多个实例运行时共享。 |
| \_MAX\_EE\_VERSION | 支持的 EmEditor 最新版本号 \* 1000。EmEditor 不使用。 |
| \_MIN\_EE\_VERSION | 支持的 EmEditor 最旧版本号 \* 1000。EmEditor 不使用。 |
| \_SUPPORT\_EE\_PRO | 如果支持 EmEditor Professional，则为 TRUE。EmEditor 不使用。 |
| \_SUPPORT\_EE\_STD | 如果支持 EmEditor Standard，则为 TRUE。EmEditor 不使用。 |
| \_USE\_CUSTOM\_BAR | 如果插件显示自定义分栏，则为 TRUE。该插件随后会与其他分栏一起列在[自定义分栏选项](../../cmd/window/pane_menu)菜单中。 |
