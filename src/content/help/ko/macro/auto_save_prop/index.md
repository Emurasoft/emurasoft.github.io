# AutoSaveProp 개체

이 개체에는 **구성 속성**의 [**자동 저장** 페이지](../../dlg/properties/autosave/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`AutoSave`](../config/auto_save) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Enabled`](enabled) | 일정한 간격으로 문서를 자동으로 저장할지 여부를 지정합니다. |
| [`Folder`](folder) | 자동 저장된 파일을 넣을 폴더를 지정합니다. [`SaveToFolder`](save_to_folder) 속성이 true일 때만 사용됩니다. |
| [`Interval`](interval) | 문서를 자동으로 저장하는 간격을 분 단위로 지정합니다. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 같은 이름의 파일이 있으면 자동 저장된 파일에 다른 이름을 붙일지 여부를 지정합니다. |
| [`SaveToFolder`](save_to_folder) | 자동 저장할 때 원본 파일을 덮어쓰지 않고 자동 저장 폴더에 저장할지 여부를 지정합니다. 제목 없는 문서는 이 속성이 true일 때만 저장됩니다. |

## 예시

### \[JavaScript\]

다음 예시는 5분마다 자동 저장하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
enabled
folder
interval
rename_if_same_name_exists
save_to_folder
```
