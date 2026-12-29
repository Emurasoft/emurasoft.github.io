# BackupProp 개체

이 개체에는 **구성 속성**의 [**백업** 페이지](../../dlg/properties/backup/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Backup`](../config/backup) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Folder`](folder) | 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **백업 폴더** 텍스트 상자에 해당합니다. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **같은 파일 이름이 존재할 경우 이름 변경** 체크 박스에 해당합니다. |
| [`SaveToFolder`](save_to_folder) | 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **백업 폴더에 백업 저장** 체크 박스에 해당합니다. |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **휴지통 이용이 불가능할 경우 백업 폴더에 저장** 체크 박스에 해당합니다. |
| [`SaveToSameFolder`](save_to_same_folder) | 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **같은 폴더에 백업 저장** 체크 박스에 해당합니다. |
| [`UseRecycleBin`](use_recycle_bin) | 구성 속성의 [**백업** 페이지](../../dlg/properties/backup/index)에 있는 **백업을 위하여 휴지통 사용** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 백업을 휴지통에 저장하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
folder
rename_if_same_name_exists
save_to_folder
save_to_folder_if_recycle_failed
save_to_same_folder
use_recycle_bin
```
