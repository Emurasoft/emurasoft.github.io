# NotepadDiary 속성 (FileProp 개체)

.LOG로 시작하는 파일을 열 때마다 끝에 날짜와 시간을 추가할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **메모장 호환 가능 다이어리** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.NotepadDiary;
object.NotepadDiary = b;
```

### \[VBScript\]

```vbscript
b = object.NotepadDiary
object.NotepadDiary = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.NotepadDiary = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
