# AutoSaveProp 개체

이 개체에는 **구성 속성**의 [**자동 저장** 페이지](../../dlg/properties/autosave/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`AutoSave`](../config/auto_save) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Enabled`](enabled) | 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **자동 저장** 체크 박스에 해당합니다. |
| [`Folder`](folder) | 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **자동 저장 폴더** 텍스트 상자에 해당합니다. |
| [`Interval`](interval) | 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 분 텍스트 상자에 해당합니다. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **같은 파일 이름이 존재할 경우 이름 변경** 체크 박스에 해당합니다. |
| [`SaveToFolder`](save_to_folder) | 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **자동 저장 폴더에 저장** 체크 박스에 해당합니다. |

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
