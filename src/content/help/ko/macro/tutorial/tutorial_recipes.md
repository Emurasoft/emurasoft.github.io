# 유용한 짧은 매크로 (튜토리얼)

다음 매크로는 그대로 사용할 수도 있고, 직접 만드는 매크로의 출발점으로 사용할 수도 있습니다. 사용하려면 매크로를 새 문서에 복사하고, 확장자를 `.jsee`로 하여 저장한 다음, **매크로** 메뉴에서 [**이 파일 선택**](../../cmd/macros/macro_select_this)을 선택합니다. 그런 다음 [매크로를 실행](tutorial_run)합니다.

## 불필요한 공백과 빈 줄 제거

다음 매크로는 줄 끝의 공백을 제거하고 단락 사이에 빈 줄을 하나만 남깁니다.

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
document.selection.Replace( "^\\n(?=\\n)", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 각 줄을 따옴표로 묶기

다음 매크로는 프로그램이나 SQL에서 사용할 목록을 만듭니다.

```javascript
document.selection.Replace( "^(.+)$", "'\\1',", eeReplaceAll | eeFindReplaceRegExp );
```

## 단어의 개수 세기

다음 매크로는 커서 위치의 단어가 문서 전체에 몇 번 나타나는지 셉니다.

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
alert( str + ": " + n );
```

## 숫자의 합계 구하기

다음 매크로는 선택한 줄이나 선택한 열에 있는 숫자를 모두 더합니다.

```javascript
alert( "합계: " + document.selection.Sum + "\r\n평균: " + document.selection.Average );
```

## 날짜 삽입

다음 매크로는 2026-01-31 형식으로 날짜를 삽입합니다.

```javascript
d = new Date();
m = d.getMonth() + 1;
day = d.getDate();
document.write( d.getFullYear() + "-" + ( m < 10 ? "0" : "" ) + m + "-" + ( day < 10 ? "0" : "" ) + day );
```

## 파일 이름 삽입

다음 매크로는 확장자를 뺀 파일 이름을 삽입합니다.

```javascript
document.write( document.Name.replace( /\.[^.]*$/, "" ) );
```

## 선택한 텍스트를 HTML 태그로 묶기

```javascript
str = prompt( "태그:", "b" );
if( str != "" ) {
	document.selection.Text = "<" + str + ">" + document.selection.Text + "</" + str + ">";
}
```

## 일치하는 문자열을 새 문서에 복사

다음 매크로는 문서에 있는 모든 웹 주소의 목록을 만듭니다.

```javascript
document.selection.Find( "https?://[^\\s\"'<>)]+", eeFindExtract | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 참조

- [작업에 맞는 메서드 찾기 (튜토리얼)](tutorial_tasks)
- [매크로용 도구 모음 버튼 만들기 (튜토리얼)](tutorial_toolbar)
- [날짜와 시간 다루기 (튜토리얼)](tutorial_date)
- [숫자 다루기 (튜토리얼)](tutorial_numbers)
