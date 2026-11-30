import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  article = generateNewArticleData(1);

  await signUpUser(page, generateNewUserData());
  await createNewArticle(page, article);
});

test('Remove an article tag for the existing article with tag', async () => {
  const tag = article.tags[0];

  await viewArticlePage.clickEditArticleButton();
  await editArticlePage.assertTagIsVisible(tag);
  await editArticlePage.removeTag(tag);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reloadArticlePage();

  await viewArticlePage.clickEditArticleButton();
  await editArticlePage.assertTagIsNotVisible(tag);
});
