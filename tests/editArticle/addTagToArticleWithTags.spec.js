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

test('Add the tag for the existing article with tags', async () => {
  const newTag = generateNewArticleData(1).tags[0];

  await viewArticlePage.clickEditArticleButton();
  await editArticlePage.assertTagIsVisible(article.tags[0]);
  await editArticlePage.fillTagField(newTag);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reloadArticlePage();

  await viewArticlePage.clickEditArticleButton();
  await editArticlePage.assertTagIsVisible(article.tags[0]);
  await editArticlePage.assertTagIsVisible(newTag);
});
