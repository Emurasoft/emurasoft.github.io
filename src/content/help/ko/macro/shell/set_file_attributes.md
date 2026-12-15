# SetFileAttributes 메서드 (Shell 개체)

지정한 파일 또는 폴더의 특성을 설정합니다.

### \[JavaScript\]

```javascript
shell.SetFileAttributes( strFile, nAttr );
```

### \[VBScript\]

```vbscript
shell.SetFileAttributes strFile, nAttr
```

## 매개 변수

`strFile`

특성을 설정할 파일 또는 폴더의 전체 경로와 이름입니다.

`nAttr`

다음 값의 조합입니다.

|     |     |
| --- | --- |
| 값 | 설명 |
| 0 | 표준 |
| 1 | 읽기 전용 |
| 2 | 숨김 |
| 4 | 시스템 |
| 32 | 보관 |

## 예시

### \[JavaScript\]

```javascript
shell.SetFileAttributes( "C:\\\\Test\\\\file.txt", 1 );
```

### \[VBScript\]

```vbscript
shell.SetFileAttributes "C:\\Test\\file.txt", 1
```

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
