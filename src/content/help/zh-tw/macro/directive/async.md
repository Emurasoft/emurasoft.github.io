# \#async 指示詞 (Script 指示詞)

指定巨集是否應以非同步方式（作為單獨的執行緒）執行。該指示詞必須在主程式碼上方，指令碼的第一行中指定。

```
#async = "off" (or "on")
```

## 參數

"off" (or "on")

如果指定 "off"，將不會以非同步方式執行巨集。否則將以非同步方式執行該巨集。預設值取決於巨集的執行方式。如果巨集在指定事件中執行，則預設為 "off"。如果巨集是透過程式碼片段外掛程式執行，則會始終同步執行該巨集。除此之外，在 **自訂巨集** 對話方塊中的 [**選項** 頁面](../../dlg/macro_customize/options/index) 中指定預設值。

## 備註

在 V8 巨集中、在由 [#include](include) 指示詞包括的檔案中、在由 [`ExecuteMacro` 方法](../editor/editor_executemacro) 以 eeRunText 作為文字執行的巨集中，以及以 eeMacroSyncOnly 執行巨集時，此指示詞會被忽略。

## 範例

不用非同步方式執行巨集。

```
#async = "off"
```

## 版本

支援 EmEditor Professional 20.8 或之後的版本。
