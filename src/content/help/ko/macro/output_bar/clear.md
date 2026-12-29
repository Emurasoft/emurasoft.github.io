# Clear 메서드 (OutputBar 개체)

출력 모음의 내용을 지웁니다.

### \[JavaScript\]

```javascript
OutputBar.Clear();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
```

## 예시

### \[JavaScript\]

다음 예시는 이전 내용을 삭제하고 새 결과를 표시합니다.

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.writeln( document.GetLines() + " lines" );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
