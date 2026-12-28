# SaveAll 메서드 (Editor 개체)

현재 열려 있는 모든 파일을 저장합니다.

### \[JavaScript\]

```javascript
editor.SaveAll();
```

### \[VBScript\]

```vbscript
editor.SaveAll
```

## 예시

### \[JavaScript\]

다음 예시는 그룹의 모든 문서에서 문자열을 바꾸고 모든 문서를 저장합니다.

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceOpenDoc );
editor.SaveAll();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
