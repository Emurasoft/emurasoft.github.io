# 所需的成員變數

CETLFrame 中的這些成員變數會向 EmEditor 提供外掛程式的相關資訊，例如名稱和圖示。所有這些變數都必須定義，外掛程式才能編譯，但 \_MAX\_EE\_VERSION、\_MIN\_EE\_VERSION 及 \_SUPPORT\_EE\_STD 除外，框架 (etlframe.h) 不使用它們。名稱以 \_ID 開頭的變數需要資源的 ID。

| 識別碼 | 說明 |
| --- | --- |
| \_IDS\_NAME | 在「自訂外掛程式」視窗中顯示為「名稱」。 |
| \_IDS\_MENU | 顯示在**外掛程式**功能表中。 |
| \_IDS\_STATUS | 顯示在外掛程式工具列的工具提示和狀態列中。 |
| \_IDS\_VER | 在「自訂外掛程式」視窗中顯示為「版本」。 |
| \_USE\_LOC\_DLL | 指定從何處載入當地語系化的資源。LOC\_USE\_PLUGIN\_DLL (0): 外掛程式 DLL 中的資源。LOC\_USE\_LOC\_DLL (1): 包含多語言使用者介面資源的獨立 DLL，放置在外掛程式的 mui 子資料夾中。LOC\_USE\_EMEDLOC\_DLL (2): EmEditor 語言 DLL (emedloc.dll)。 |
| \_IDB\_BITMAP | 16 色，16x16 px。用作所有工具列調色盤和大小的預設圖示的點陣圖。 如果 EmEditor 未載入圖示，請嘗試使用小畫家將其匯出。 以下圖示圖像用於使用不同的工具列設定時進行最佳顯示。 |
| \_IDB\_16C\_24 | 16 色，24x24 px。 |
| \_IDB\_TRUE\_16\_DEFAULT | 全彩 (24 或 32 位元)，16x16 px。 |
| \_IDB\_TRUE\_16\_HOT | 全彩，16x16 px。游標懸停在圖示上時顯示此圖像。 |
| \_IDB\_TRUE\_16\_BW | 全彩，16x16 px，黑白。當外掛程式停用時顯示。 |
| \_IDB\_TRUE\_24\_DEFAULT | 全彩，24x24 px。 |
| \_IDB\_TRUE\_24\_HOT | 全彩，24x24 px。游標懸停在圖示上時顯示此圖像。 |
| \_IDB\_TRUE\_24\_BW | 全彩，24x24 px，黑白。 |
| \_MASK\_TRUE\_COLOR | 在全彩圖示中變透明的顏色。用 RGB(r,g,b) 設定值。 |
| \_ALLOW\_OPEN\_SAME\_GROUP | 如果外掛程式允許 EmEditor 在同一個群組中開啟新檔案，則為 TRUE。 |
| \_ALLOW\_MULTIPLE\_INSTANCES | 如果外掛程式支援多個執行個體，則為 TRUE。 如果允許外掛程式同時在多個框架視窗中執行，則此訊息應該返回 TRUE。 請注意，當多個執行個體執行時，全域變數是共用的。 |
| \_MAX\_EE\_VERSION | 支援的 EmEditor 最新版本號 \* 1000。EmEditor 不使用。 |
| \_MIN\_EE\_VERSION | 支援的 EmEditor 最舊版本號 \* 1000。EmEditor 不使用。 |
| \_SUPPORT\_EE\_PRO | 如果支援 EmEditor Professional，則為 TRUE。EmEditor 不使用。 |
| \_SUPPORT\_EE\_STD | 如果支援 EmEditor Standard，則為 TRUE。EmEditor 不使用。 |
| \_USE\_CUSTOM\_BAR | 如果外掛程式顯示自訂列，則為 TRUE。該外掛程式會與其他自訂列一起列在[自訂列選項](../../cmd/window/pane_menu)功能表中。 |
