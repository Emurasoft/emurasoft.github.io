# To Find Numbers or Dates in a Range

EmEditor can find all numbers from 1 to 100, or all dates in August. You do not need a regular expression.

## To Find Numbers

1. On the **Search** menu, select [**Find**](../../cmd/search/edit_find).
2. Select **Number range**. The [**Enter Number Range** dialog box](../../dlg/number_range/index) appears.
3. In **Minimum number** and **Maximum number**, type the numbers. Leave one of them empty if there is no limit.
4. Select **Integers** or **Decimal numbers**, and click **OK**.
5. Click **Find Next**.

You can also use **Number range** in the **Replace**, **Find in Files**, **Replace in Files**, and **Advanced Filter** dialog boxes.

## To Find Dates or Times

In step 4, select **Dates/times**, and select the format that the document uses. For example, `yyyy-MM-dd` is the format of `2026-08-15`.

## To Type the Range Yourself

| Type this | To find this |
| --- | --- |
| `[1 , 100]` | Whole numbers from 1 to 100 |
| `[1000 , ]` | Whole numbers of 1,000 or more |
| `[ , 0)` | Whole numbers less than 0 |
| `[1.0 , 10.0]` | Numbers from 1 to 10, such as 2.75 |
| `[2026-08-01 , 2026-08-31 "yyyy-MM-dd"]` | Dates in August 2026 |
| `[13:00:00 , 13:59:59 "HH:mm:ss"]` | Times from 13:00 to 13:59 |
| `192.168.0.0/16` | IP addresses that start with 192.168 |

With `[` and `]`, the number itself is in the range. With `(` and `)`, it is not. For all the options, see [Number Range Expression Syntax](number_range_syntax).

## To Show Only the Lines with These Numbers

1. On the **Filter** toolbar, click ![Use Number Range](../../images/use_number_range.webp) [**Use Number Range**](../../cmd/search/filterbar_number_range). {{pro}}
2. Type the range in the box.

In a CSV document, first select the column in the list next to the box. Then the numbers in the other columns do not count.

## If EmEditor Finds Too Much or Too Little

- A range without a decimal point finds only whole numbers. To find 12.5 too, type `[1.0 , 100.0]`.
- EmEditor reads a number with a comma, such as `1,500`, as two numbers.
- EmEditor also finds the numbers in other text, such as the year in a date or the number in `A1500`. If some text always comes before or after your numbers, type it in **Prefix** or **Suffix** in the **Enter Number Range** dialog box.

## See Also

- [To Find a Text String](search_find)
- [To Show Only the Lines You Need (Filter)](search_filter)
- [To Use Regular Expressions](search_regexp)
