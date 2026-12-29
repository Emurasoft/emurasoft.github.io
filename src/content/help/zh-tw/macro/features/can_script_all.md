# 能在 EmEditor 中定義大部分操作 (功能)

您在 EmEditor 中進行的操作，巨集幾乎都能做到。巨集使用 EmEditor 的文件物件模型 (DOM)，其中有數十個物件，以及數百個屬性和方法：

| 物件 | 巨集可以執行的操作 |
| --- | --- |
| [`Selection`](../selection/index) | 讀取、變更、尋找和取代文字，以及移動游標 |
| [`Document`](../document/index) | 讀取行和儲存格、排序、篩選和儲存 |
| [`Editor`](../editor/index) | 開啟檔案、比較文件、搜尋檔案和執行命令 |
| [`Window`](../window/index) | 顯示訊息和功能表，以及捲動 |
| [`Config`](../config/index) | 讀取和變更組態的設定 |
| [`Shell`](../shell/index) | 執行其他程式，以及處理其他視窗 |

如果某項工作沒有方法，巨集可以執行 EmEditor 的任何[命令](../../cmd/index)。請參閱[執行 EmEditor 的命令 (教學)](../tutorial/tutorial_command)。

若要尋找適合某項工作的方法，請參閱[尋找合適的方法 (教學)](../tutorial/tutorial_tasks)。
