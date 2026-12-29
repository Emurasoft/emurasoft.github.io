# Add 메서드 (NoWrapList 컬렉션)

줄 끝에서 나누지 않을 단어를 추가합니다.

### \[JavaScript\]

```javascript
list.Add( sName, bEnabled );
```

### \[VBScript\]

```vbscript
list.Add sName, bEnabled
```

## 매개 변수

`sName`

추가할 항목의 이름을 지정합니다.

`bEnabled`

항목을 사용할지 여부를 지정합니다.

## 참고

이름이 같은 항목(대/소문자 구분 안 함)이 이미 있으면 항목을 추가하지 않고 해당 항목의 사용 여부를 변경합니다.

## 예시

### \[JavaScript\]

다음 예시는 줄 끝에서 나누지 않을 단어를 추가합니다.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
