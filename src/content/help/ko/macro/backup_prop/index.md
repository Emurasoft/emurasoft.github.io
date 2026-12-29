# BackupProp 개체

이 개체에는 **구성 속성**의 [**백업** 페이지](../../dlg/properties/backup/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Backup`](../config/backup) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Folder`](folder) | 백업 폴더를 지정합니다. "backup"과 같이 백슬래시가 없는 이름은 각 파일이 있는 폴더의 하위 폴더를 뜻합니다. |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 같은 이름의 파일이 있으면 백업에 다른 이름을 붙일지 여부를 지정합니다. |
| [`SaveToFolder`](save_to_folder) | 파일을 저장할 때마다 이전 파일을 백업 폴더에 복사할지 여부를 지정합니다. |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 네트워크 드라이브와 같이 드라이브에 휴지통이 없으면 백업을 백업 폴더에 저장할지 여부를 지정합니다. |
| [`SaveToSameFolder`](save_to_same_folder) | 파일을 저장할 때마다 이전 파일을 같은 폴더에 남겨 둘지 여부를 지정합니다. |
| [`UseRecycleBin`](use_recycle_bin) | 파일을 저장할 때마다 이전 파일을 휴지통으로 보낼지 여부를 지정합니다. |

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
