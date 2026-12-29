# Remove 메서드 (NoWrapList 컬렉션)

목록에서 단어를 제거합니다.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정하거나, 항목의 이름을 문자열로 지정합니다(대/소문자 구분 안 함).

## 예시

### \[JavaScript\]

다음 예시는 단어를 추가한 다음 제거합니다.

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Remove( "New York" );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
